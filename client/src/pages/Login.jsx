import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token); // Save the key
      navigate("/admin"); // Send you to the dashboard
    } catch (err) {
      setError(err.response?.data?.msg || "Login failed");
    }
  };

  return (
    <div className="flex items-center justify-center h-[80vh] bg-white">
      <form
        onSubmit={handleLogin}
        className="p-8 border border-gray-200 w-96 rounded-lg shadow-sm"
      >
        <h2 className="text-2xl font-bold mb-6 text-center tracking-tighter">
          ADMIN LOGIN
        </h2>
        {error && (
          <p className="text-red-500 mb-4 text-sm text-center">{error}</p>
        )}

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 border mb-4 rounded focus:outline-black"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 border mb-6 rounded focus:outline-black"
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-black text-white p-3 rounded font-bold hover:bg-gray-800 transition"
        >
          ENTER DASHBOARD
        </button>
      </form>
    </div>
  );
}
