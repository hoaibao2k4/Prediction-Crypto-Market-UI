import { apiSlice } from "./apiSlice";
import type { BetRequest, BetResponse } from "@/types/bet";
import type { PageResponse } from "@/types";

export const betApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    placeBet: builder.mutation<void, BetRequest>({
      query: (body) => ({
        url: "/bets",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Bet"],
    }),
    getBetHistory: builder.query<PageResponse<BetResponse>, { page: number; size: number; sort?: string }>({
      query: ({ page, size, sort }) => ({
        url: "/bets/history",
        params: { page, size, sort },
      }),
      providesTags: ["Bet"],
    }),
  }),
});

export const { usePlaceBetMutation, useGetBetHistoryQuery } = betApiSlice;
