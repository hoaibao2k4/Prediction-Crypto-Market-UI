import { useAppDispatch } from "@/hooks/store";
import { predictionApiSlice } from "@/stores/api/predictionApiSlice";
import { useCallback, useEffect, useRef } from "react";

const RTT_SAMPLE_COUNT = 5;
const RTT_RESYNC_INTERVAL_MS = 5 * 60 * 1000; // auto sync 5 minutes

export const useTimeSync = () => {
  const offsetRef = useRef<number>(0);

  const dispatch = useAppDispatch();

  const performSync = useCallback(async () => {
    const samples: number[] = [];

    for (let i = 0; i < RTT_SAMPLE_COUNT; i++) {
      const p0 = performance.now();

      const result = await dispatch(
        predictionApiSlice.endpoints.getServerTime.initiate(undefined, {
          forceRefetch: true,
        }),
      );

      const p1 = performance.now();
      const t1_absolute = Date.now();

      if (result.data !== undefined) {
        const rtt = p1 - p0;
        const latency = rtt / 2;
        const offset = result.data + latency - t1_absolute;

        samples.push(offset);

        await new Promise((r) => setTimeout(r, 50)); // 50ms rest
      }
    }

    if (samples.length === 0) return;

    samples.sort((a, b) => a - b);
    const median = samples[Math.floor(samples.length / 2)];
    offsetRef.current = median;

    console.debug(`[TimeSync] Offset: ${median.toFixed(1)}ms (${samples.length} samples)`);
  }, [dispatch]);

  useEffect(() => {
    performSync();

    const intervalId = setInterval(performSync, RTT_RESYNC_INTERVAL_MS);

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        performSync();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      clearInterval(intervalId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [performSync]);

  const getServerNow = useCallback((): number => Date.now() + offsetRef.current, []);

  return { getServerNow, offsetRef };
};
