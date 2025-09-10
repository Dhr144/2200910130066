import { useMutation, useQueryClient } from "@tanstack/react-query";
import { shortenUrlsApi } from "../lib/api";

export function useUrlShortener() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: shortenUrlsApi,
    onSuccess: () => {
      // Invalidate statistics queries to refresh data
      queryClient.invalidateQueries({ queryKey: ["/api/statistics"] });
    },
    onError: (error) => {
      console.error("Error shortening URLs:", error);
    }
  });

  const shortenUrls = async (urls) => {
    const results = [];
    
    for (const url of urls) {
      try {
        const result = await mutation.mutateAsync(url);
        results.push({
          success: true,
          originalUrl: url.longUrl,
          shortUrl: result.shortUrl,
          shortcode: result.shortcode,
          expiryDate: result.expiryDate,
          timestamp: new Date().toISOString(),
          ...result
        });
      } catch (error) {
        results.push({
          success: false,
          originalUrl: url.longUrl,
          error: error.message || "Failed to shorten URL",
          timestamp: new Date().toISOString()
        });
      }
    }
    
    return results;
  };

  return {
    shortenUrls,
    isLoading: mutation.isPending,
    error: mutation.error
  };
}