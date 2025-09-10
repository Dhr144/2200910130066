import { useQuery } from "@tanstack/react-query";
import { getStatisticsApi } from "../lib/api";

export function useStatistics() {
  return useQuery({
    queryKey: ["/api/statistics"],
    queryFn: getStatisticsApi,
    staleTime: 30000, // Refresh every 30 seconds
    refetchOnWindowFocus: true,
    retry: 2
  });
}