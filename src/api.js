import axios from "axios";

// create a pre-configured instance; adjust baseURL as needed or use env variable
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api",
  // you can set headers here, e.g. Authorization
});

export default api;
