import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api" });

// This automatically adds your token to every request if you are logged in
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers["x-auth-token"] = token;
  }
  return req;
});

export default API;
