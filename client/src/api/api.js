import axios from "axios";

// Change this from localhost to your REAL Render URL
const API = axios.create({
  baseURL: "https://photography-backend-xyz.onrender.com/api",
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers["x-auth-token"] = token;
  }
  return req;
});

export default API;
