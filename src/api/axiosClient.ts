import axios from "axios";

// Single configured axios instance used by every api/*.ts file.
// withCredentials lets the httpOnly auth cookie set by the backend ride along
// automatically, so we don't need to manually attach a token on every call.
export const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "/api",
  withCredentials: true,
});

// If a request ever comes back 401, the user's session has expired - bounce
// them to login rather than letting the UI sit in a broken half-logged-in state.
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && window.location.pathname !== "/login") {
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);
