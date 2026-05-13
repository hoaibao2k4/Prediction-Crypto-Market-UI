import { useState, useEffect, useRef } from "react";
import { useTimeSync } from "@/hooks/useTimeSync";

interface UsePredictionCountdownProps {
  createdAt: string | undefined;
  serverTime: number | undefined;
  status: string | undefined;
}

export const usePredictionCountdown = ({ createdAt, serverTime, status }: UsePredictionCountdownProps) => {
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const endTimeRef = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null); // save id interval

  const { getServerNow } = useTimeSync();

  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    let initialTimerRef: ReturnType<typeof setTimeout> | null = null;

    if (createdAt && serverTime && status === "VOTING") {
      const createdTime = new Date(createdAt).getTime();

      const targetServerEndTime = createdTime + 180 * 1000;

      const msRemaining = targetServerEndTime - getServerNow();

      if (msRemaining <= 0) {
        initialTimerRef = setTimeout(() => setTimeLeft(0), 0);
        return () => {
          if (initialTimerRef) clearTimeout(initialTimerRef);
        };
      }

      endTimeRef.current = targetServerEndTime;

      const calculateTimeLeft = () => {
        if (!endTimeRef.current) return;

        const difference = Math.max(0, Math.floor((endTimeRef.current - getServerNow()) / 1000));

        setTimeLeft(difference);

        if (difference === 0 && timerRef.current) {
          clearInterval(timerRef.current);
        }
      };

      initialTimerRef = setTimeout(calculateTimeLeft, 0);
      timerRef.current = setInterval(calculateTimeLeft, 1000);

      const handleVisibilityChange = () => {
        if (document.visibilityState === "visible") {
          calculateTimeLeft();
        }
      };

      document.addEventListener("visibilitychange", handleVisibilityChange);

      return () => {
        if (initialTimerRef) clearTimeout(initialTimerRef);
        if (timerRef.current) clearInterval(timerRef.current);
        document.removeEventListener("visibilitychange", handleVisibilityChange);
      };
    } else {
      initialTimerRef = setTimeout(() => setTimeLeft(0), 0);
      return () => {
        if (initialTimerRef) clearTimeout(initialTimerRef);
      };
    }
  }, [createdAt, serverTime, status, getServerNow]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return {
    timeLeft,
    formattedTime: timeLeft !== null ? formatTime(timeLeft) : "--:--",
  };
};
