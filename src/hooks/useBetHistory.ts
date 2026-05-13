import { useGetBetHistoryQuery } from "@/stores/api/betApiSlice";
import { useState } from "react";

export const useBetHistory = (initialSize = 10) => {
  const [page, setPage] = useState(0);
  const [size] = useState(initialSize);

  const { data, isLoading, isError, isFetching } = useGetBetHistoryQuery({
    page,
    size,
    sort: "createdAt,desc",
  });

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  return {
    history: data?.content || [],
    pagination: {
      totalElements: data?.totalElements || 0,
      totalPages: data?.totalPages || 0,
      currentPage: page,
      size,
    },
    isLoading,
    isError,
    isFetching,
    handlePageChange,
  };
};
