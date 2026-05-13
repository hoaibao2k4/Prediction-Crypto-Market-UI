import { fetchHistoricalKlines } from "@/utils/binance";
import { getErrorMessage } from "@/utils/errorHelper";
import { isJsonObject, parseJsonMessage } from "@/utils/json";
import {
  CandlestickSeries,
  ColorType,
  createChart,
  type IChartApi,
  type IPriceLine,
  type ISeriesApi,
  type CandlestickData as LWCandlestickData,
  type UTCTimestamp,
} from "lightweight-charts";
import { useEffect, useRef, useState } from "react";
import type { PriceUpdateResponse, UseBinanceChartProps } from "@/types";

const normalizeSymbol = (value: string) => value.replace("/", "").toUpperCase();

const parsePriceUpdate = (body: string): PriceUpdateResponse | null => {
  const parsed = parseJsonMessage(body, "/topic/price");
  if (!isJsonObject(parsed)) return null;

  const { symbol, price, eventTime } = parsed;
  if (typeof symbol !== "string") return null;
  if (typeof price !== "number" && typeof price !== "string") return null;
  if (eventTime !== undefined && typeof eventTime !== "number") return null;

  return {
    symbol: typeof symbol === "string" ? symbol : "",
    price: typeof price === "number" || typeof price === "string" ? price : 0,
    eventTime: typeof eventTime === "number" ? eventTime : undefined,
  };
};

export const useBinanceChart = ({ containerId, symbol, targets }: UseBinanceChartProps) => {
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const priceLinesRef = useRef<IPriceLine[]>([]);
  const lastBarRef = useRef<LWCandlestickData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isRealtimeConnected, setIsRealtimeConnected] = useState(false);

  useEffect(() => {
    const container = document.getElementById(containerId);
    if (!container) return;
    const normalizedSymbol = normalizeSymbol(symbol);
    const abortController = new AbortController();
    const resetStateTimer = setTimeout(() => {
      setIsLoading(true);
      setError(null);
      setIsRealtimeConnected(false);
    }, 0);

    // 1. Initialize Chart
    const chart = createChart(container, {
      layout: {
        background: { type: ColorType.Solid, color: "transparent" },
        textColor: "#94a3b8",
      },
      grid: {
        vertLines: { color: "#1e293b" },
        horzLines: { color: "#1e293b" },
      },
      width: container.clientWidth,
      height: 450,
      timeScale: {
        timeVisible: true,
        secondsVisible: false,
      },
    });

    const series = chart.addSeries(CandlestickSeries, {
      upColor: "#10b981",
      downColor: "#ef4444",
      borderVisible: false,
      wickUpColor: "#10b981",
      wickDownColor: "#ef4444",
      priceFormat: {
        type: "price",
        precision: 8,
        minMove: 0.00000001,
      },
    });

    chartRef.current = chart;
    seriesRef.current = series;

    // 2. Fetch Historical Data
    fetchHistoricalKlines(normalizedSymbol, "1m", 100, abortController.signal)
      .then((data) => {
        const formattedData = data.map((item) => ({
          ...item,
          time: item.time as UTCTimestamp,
        }));
        series.setData(formattedData);
        lastBarRef.current = formattedData.at(-1) ?? null;
        chart.timeScale().fitContent();
      })
      .catch((fetchError: unknown) => {
        if (abortController.signal.aborted) return;
        console.error("Failed to fetch historical market data:", fetchError);
        setError(getErrorMessage(fetchError));
      })
      .finally(() => {
        if (!abortController.signal.aborted) {
          setIsLoading(false);
        }
      });

    // 3. Listen to price updates via global event (from shared useSocket)
    const handlePriceUpdate = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      const body = customEvent.detail;
      if (!body) return;

      const priceUpdate = parsePriceUpdate(body);
      if (!priceUpdate || normalizeSymbol(priceUpdate.symbol) !== normalizedSymbol) return;

      const price =
        typeof priceUpdate.price === "number"
          ? priceUpdate.price
          : Number.parseFloat(priceUpdate.price);
      if (!Number.isFinite(price)) return;

      const timestampMs = priceUpdate.eventTime ?? Date.now();
      const bucketTime = (Math.floor(timestampMs / 60000) * 60) as UTCTimestamp;
      const previousBar = lastBarRef.current;
      const nextBar: LWCandlestickData =
        previousBar && previousBar.time === bucketTime
          ? {
              ...previousBar,
              high: Math.max(previousBar.high, price),
              low: Math.min(previousBar.low, price),
              close: price,
            }
          : {
              time: bucketTime,
              open: price,
              high: price,
              low: price,
              close: price,
            };

      lastBarRef.current = nextBar;
      series.update(nextBar);
    };

    window.addEventListener("price-update", handlePriceUpdate);
    setIsRealtimeConnected(true);

    const handleResize = () => {
      chart.applyOptions({ width: container.clientWidth });
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("price-update", handlePriceUpdate);
      clearTimeout(resetStateTimer);
      abortController.abort();
      chart.remove();
    };
  }, [containerId, symbol]);

  // 4. Update Price Lines (Targets)
  useEffect(() => {
    if (!seriesRef.current) return;

    priceLinesRef.current.forEach((line) => seriesRef.current?.removePriceLine(line));
    priceLinesRef.current = [];

    if (!targets) return;

    const lines: IPriceLine[] = [];

    if (targets.open) {
      lines.push(
        seriesRef.current.createPriceLine({
          price: targets.open,
          color: "#6366f1",
          lineWidth: 2,
          lineStyle: 2,
          axisLabelVisible: true,
          title: "OPEN",
        }),
      );
    }

    if (targets.up) {
      lines.push(
        seriesRef.current.createPriceLine({
          price: targets.up,
          color: "#10b981",
          lineWidth: 2,
          lineStyle: 2,
          axisLabelVisible: true,
          title: "TARGET UP",
        }),
      );
    }

    if (targets.down) {
      lines.push(
        seriesRef.current.createPriceLine({
          price: targets.down,
          color: "#ef4444",
          lineWidth: 2,
          lineStyle: 2,
          axisLabelVisible: true,
          title: "TARGET DOWN",
        }),
      );
    }

    priceLinesRef.current = lines;
  }, [targets]);

  return { chartRef, seriesRef, isLoading, error, isRealtimeConnected };
};
