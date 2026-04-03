// Central configuration for API URL
// In development, it defaults to localhost:3000
// In production (Vercel), it will use the environment variable VITE_API_BASE_URL
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

export default API_BASE_URL;
