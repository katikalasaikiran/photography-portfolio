import { useState } from "react";
import API from "../api/api";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/messages", formData);
      setStatus("Message sent! I'll get back to you soon.");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus("Failed to send message.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8 uppercase tracking-tighter text-center">
        Book a Session
      </h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="w-full border p-3 rounded"
          placeholder="Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
        <input
          className="w-full border p-3 rounded"
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />
        <input
          className="w-full border p-3 rounded"
          placeholder="Subject (e.g. Wedding Inquiry)"
          value={formData.subject}
          onChange={(e) =>
            setFormData({ ...formData, subject: e.target.value })
          }
        />
        <textarea
          className="w-full border p-3 rounded h-32"
          placeholder="Tell me about your project..."
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          required
        />
        <button className="w-full bg-black text-white p-4 font-bold uppercase tracking-widest hover:bg-gray-800 transition">
          Send Message
        </button>
        {status && <p className="text-center mt-4 font-medium">{status}</p>}
      </form>
    </div>
  );
}
