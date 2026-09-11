import publicApi from './publicAxios';
import type { PublicMedia } from '@/types/content';

/** Fetches one media item's metadata (including its public URL) by id. */
export async function fetchPublicMedia(id: string): Promise<PublicMedia> {
  const { data } = await publicApi.get<PublicMedia>(`/public/media/${id}`);
  return data;
}
