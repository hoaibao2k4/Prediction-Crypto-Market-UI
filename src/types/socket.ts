import type { BetStatus } from "./bet";

declare module "sockjs-client" {
  interface Options {
    withCredentials?: boolean;
  }
}

export type JsonPrimitive = string | number | boolean | null;
export type JsonArray = JsonValue[];
export type JsonValue = JsonPrimitive | JsonObject | JsonArray;

export interface JsonObject {
  [key: string]: JsonValue;
}

export interface BetNotificationPayload {
  status?: BetStatus | "INFO";
  message?: string;
}
