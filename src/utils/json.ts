import type { JsonObject, JsonValue } from "@/types";

export const parseJsonMessage = (body: string, source: string): JsonValue | null => {
  try {
    return JSON.parse(body) as JsonValue;
  } catch (error) {
    console.error(`Failed to parse JSON message from ${source}:`, error);
    return null;
  }
};

export const isJsonObject = (value: JsonValue | null): value is JsonObject => {
  return typeof value === "object" && value !== null && !Array.isArray(value);
};
