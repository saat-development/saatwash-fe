import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL;

if (!baseURL) {
  // Do not throw here: this module is imported by every route (via the catalog
  // hook), so a module-level throw would crash the entire app before any
  // route's loading/error UI can render. Log loudly and let requests fail
  // naturally—React Query's existing isError states already surface this.
  console.error(
    'VITE_API_URL is not set. Define it in .env (see .env.example) before starting or building the app.',
  );
}

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// saat-content-be's saatmenu-integration endpoints require a `project` query
// param on every request; saatwash-fe always talks to the WASH catalog.
api.interceptors.request.use((config) => {
  config.params = { project: 'WASH', ...config.params };
  return config;
});

export default api;
