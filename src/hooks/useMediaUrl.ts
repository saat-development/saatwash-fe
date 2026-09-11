import { useQuery } from '@tanstack/react-query';
import { fetchPublicMedia } from '@/api/publicMedia';

/** Resolves a CMS section's primaryMediaId to its public URL. Returns undefined while loading, missing, or absent. */
export function useMediaUrl(mediaId: string | null | undefined): string | undefined {
  const { data } = useQuery({
    queryKey: ['public-media', mediaId],
    queryFn: () => fetchPublicMedia(mediaId as string),
    enabled: Boolean(mediaId),
    staleTime: 60_000,
  });

  return data?.url;
}
