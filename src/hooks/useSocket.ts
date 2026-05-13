import { apiSlice } from "@/stores/api/apiSlice";
import { predictionApiSlice } from "@/stores/api/predictionApiSlice";
import { addNotification } from "@/stores/slices/notificationSlice";
import type { BetNotificationPayload, RoundResponse } from "@/types";
import { isJsonObject, parseJsonMessage } from "@/utils/json";
import { Client } from "@stomp/stompjs";
import { useEffect, useRef } from "react";
import toast from "react-hot-toast";
import SockJS from "sockjs-client";
import { useAppDispatch } from "./store";

function isRoundResponse(val: unknown): val is RoundResponse {
  if (typeof val !== "object" || val === null) return false;

  const obj = val as Record<string, unknown>;
  return (
    typeof obj.id === "number" && typeof obj.symbol === "string" && typeof obj.status === "string"
  );
}

export const useSocket = () => {
  const clientRef = useRef<Client | null>(null);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const client = new Client({
      webSocketFactory: () =>
        new SockJS(`${import.meta.env.VITE_API_URL}/api/v1/ws`, null, {
          withCredentials: true,
        }),
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      onConnect: () => {
        console.log("WebSocket CONNECTED");
        toast.success("Connected to real-time server");

        client.subscribe("/topic/round", (message) => {
          if (!message.body) return;

          const parsed = parseJsonMessage(message.body, "/topic/round");
          if (!isRoundResponse(parsed)) return;

          const newRound = parsed;
          console.log("New Round Started:", newRound);
          dispatch(
            predictionApiSlice.util.updateQueryData("getCurrentRound", undefined, () => {
              return newRound;
            }),
          );
        });

        client.subscribe("/topic/round/status", (message) => {
          if (!message.body) return;

          const parsed = parseJsonMessage(message.body, "/topic/round/status");
          if (!isRoundResponse(parsed)) return;

          const updatedRound = parsed;
          console.log("Round Status Changed:", updatedRound);

          dispatch(
            predictionApiSlice.util.updateQueryData("getCurrentRound", undefined, (draft) => {
              if (draft?.id === updatedRound.id) {
                return updatedRound;
              }
              return draft;
            }),
          );

          if (updatedRound.status === "SETTLED" || updatedRound.status === "CANCELLED") {
            dispatch(apiSlice.util.invalidateTags(["Bet"]));
          }
        });

        client.subscribe("/user/queue/notifications", (message) => {
          if (!message.body) return;

          const parsed = parseJsonMessage(message.body, "/user/queue/notifications");
          if (!isJsonObject(parsed)) return;

          const data = parsed as BetNotificationPayload;
          const text =
            typeof data.message === "string" && data.message.trim()
              ? data.message
              : "You have a new notification";

          if (data.status === "WIN") {
            toast.success(text, { duration: 5000 });
            dispatch(addNotification({ type: "WIN", title: "Bet Won", message: text }));
          } else if (data.status === "LOSE") {
            toast.error(text, { duration: 5000 });
            dispatch(addNotification({ type: "LOSE", title: "Bet Lost", message: text }));
          } else {
            toast(text);
            dispatch(addNotification({ type: "INFO", title: "Notification", message: text }));
          }
        });
        client.subscribe("/topic/price", (message) => {
          if (!message.body) return;
          window.dispatchEvent(new CustomEvent("price-update", { detail: message.body }));
        });
      },
      onStompError: (frame) => {
        console.error("Broker reported err: " + frame.headers["message"]);
        toast.error("WebSocket Error: " + frame.headers["message"]);
      },
      onDisconnect: () => {
        console.log("WebSocket DISCONNECTED");
        toast.error("Disconnected from server. Attempting to reconnect...");
      },
      onWebSocketClose: () => {
        console.log("WebSocket connection closed");
      },
    });

    client.activate();
    clientRef.current = client;

    return () => {
      client.deactivate();
    };
  }, [dispatch]);

  return clientRef;
};
