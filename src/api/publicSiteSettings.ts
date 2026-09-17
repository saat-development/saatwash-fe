import publicApi from './publicAxios';
import type { PublicSiteSettings } from '@/types/content';

/** Fetches the WASH storefront's public branding/contact settings (logo, favicon, etc). */
export async function fetchPublicSiteSettings(): Promise<PublicSiteSettings> {
  const { data } = await publicApi.get<PublicSiteSettings>('/public/site-settings');
  return data;
}
