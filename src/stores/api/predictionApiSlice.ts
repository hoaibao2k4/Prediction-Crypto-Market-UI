import type { RoundResponse } from "@/types/prediction";
import { apiSlice } from "./apiSlice";

export const predictionApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCurrentRound: builder.query<RoundResponse | null, void>({
      query: () => "/rounds/current",
      providesTags: ["Round"],
    }),
    // Lightweight endpoint for RTT calculation — no cache, always fresh
    getServerTime: builder.query<number, void>({
      query: () => "/rounds/time",
    }),
  }),
});

export const { useGetCurrentRoundQuery, useGetServerTimeQuery } = predictionApiSlice;
