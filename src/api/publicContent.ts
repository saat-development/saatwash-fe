import publicApi from './publicAxios';
import type { CmsSection } from '@/types/content';

/** Fetches every published CMS section for the WASH storefront across all pages. */
export async function fetchPublicContent(): Promise<CmsSection[]> {
  const { data } = await publicApi.get<CmsSection[]>('/public/content');
  return data;
}
