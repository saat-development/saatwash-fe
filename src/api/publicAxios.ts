import axios from 'axios';

// VITE_API_URL is scoped to /saatmenu-integration (see api/axios.ts), but the
// CMS "public" endpoints (/public/content, /public/media, ...) live at the
// API root, not under that path — so this instance strips that suffix back
// off to get the shared host.
const integrationBaseUrl = import.meta.env.VITE_API_URL;
const rootBaseUrl = integrationBaseUrl?.replace(/\/saatmenu-integration\/?$/, '');

if (!rootBaseUrl) {
  console.error(
    'VITE_API_URL is not set. Define it in .env (see .env.example) before starting or building the app.',
  );
}

const publicApi = axios.create({
  baseURL: rootBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
});

// saat-content-be's public content/media endpoints require a `project` query
// param; saatwash-fe always talks to the WASH storefront.
publicApi.interceptors.request.use((config) => {
  config.params = { project: 'WASH', ...config.params };
  return config;
});

export default publicApi;
