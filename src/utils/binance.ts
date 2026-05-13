import type { CandlestickData, KlineResponse } from "@/types";

const BASE_URL = import.meta.env.VITE_API_URL + "/api/v1";

export const fetchHistoricalKlines = async (
  symbol: string,
  interval = "1m",
  limit = 100,
  signal?: AbortSignal
): Promise<CandlestickData[]> => {
  const query = `?symbol=${symbol.toUpperCase()}&interval=${interval}&limit=${limit}`;
  const response = await fetch(`${BASE_URL}/market/klines${query}`, { signal });

  if (!response.ok) {
    throw new Error(await getMarketDataErrorMessage(response));
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("Invalid market data response");
  }

  return formatBackendKlineData(data as KlineResponse[]);
};

const formatBackendKlineData = (data: KlineResponse[]): CandlestickData[] => {
  return data.map((d) => ({
    time: d.openTime / 1000,
    open: toFiniteNumber(d.open, "open"),
    high: toFiniteNumber(d.high, "high"),
    low: toFiniteNumber(d.low, "low"),
    close: toFiniteNumber(d.close, "close"),
  }));
};

const toFiniteNumber = (value: number | string, field: string): number => {
  const numericValue = typeof value === "number" ? value : Number.parseFloat(value);
  if (!Number.isFinite(numericValue)) {
    throw new Error(`Invalid ${field} value in market data response`);
  }
  return numericValue;
};

const getMarketDataErrorMessage = async (response: Response): Promise<string> => {
  try {
    const data: unknown = await response.json();
    if (typeof data === "object" && data !== null && "message" in data) {
      const message = data.message;
      if (typeof message === "string" && message.trim()) {
        return message;
      }
    }
  } catch {
    // Response body is optional for failed market-data requests.
  }

  return `Market data request failed with status ${response.status}`;
};
