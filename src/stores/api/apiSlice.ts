import { logout } from "@/stores/slices/authSlice";
import { type BaseQueryFn, type FetchArgs, type FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: `${import.meta.env.VITE_API_URL}/api/v1`,
  prepareHeaders: (headers) => {
    return headers;
  },
  credentials: "include", // enable cookie
});

// Mutex lock for handling multiple 401 requests simultaneously
type RefreshResult = { data?: unknown; error?: FetchBaseQueryError };
let refreshPromise: Promise<RefreshResult> | null = null;

const baseQueryWithReauth: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions,
) => {
  let result = await baseQuery(args, api, extraOptions);

  const url = typeof args === "string" ? args : args?.url;
  const isAuthPath = url === "/auth/login" || url === "/auth/refresh";

  if (result.error?.status === 401 && !isAuthPath) {
    
    refreshPromise ??= (async () => {
      try {
        return await baseQuery(
          {
            url: "/auth/refresh",
            method: "POST",
          },
          api,
          extraOptions
        );
      } finally {
        refreshPromise = null;
      }
    })();

    const refreshResult = await refreshPromise;

    if (refreshResult.error) {
      // Refresh failed, logout user
      api.dispatch(logout());
    } else {
      // Refresh successful, retry the original query
      result = await baseQuery(args, api, extraOptions);
    }
  }

  return result;
};

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Auth", "Bet", "Round"],
  endpoints: () => ({}),
});
