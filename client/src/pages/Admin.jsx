import { useState, useEffect } from "react";
import API from "../api/api";
import { Upload, Plus, Trash2 } from "lucide-react";

export default function Admin() {
  const [categories, setCategories] = useState([]);
  const [media, setMedia] = useState([]);
  const [newName, setNewName] = useState("");
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [selectedCat, setSelectedCat] = useState("");
  const [loading, setLoading] = useState(false); // Added to show progress

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [catRes, mediaRes] = await Promise.all([
        API.get("/category"),
        API.get("/media"),
      ]);
      setCategories(catRes.data);
      setMedia(mediaRes.data);
    } catch (err) {
      console.error("Fetch error", err);
    }
  };

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    await API.post("/category", { name: newName });
    setNewName("");
    fetchData();
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file || !selectedCat) return alert("Select file and category");

    setLoading(true); // Start loading
    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title);
    formData.append("categoryId", selectedCat);
    formData.append("type", "image");

    try {
      await API.post("/media/upload", formData);
      alert("Uploaded successfully!");
      setTitle("");
      setFile(null);
      fetchData();
    } catch (err) {
      alert("Upload failed. Make sure the file isn't too large.");
    } finally {
      setLoading(false); // Stop loading
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this photo?")) {
      await API.delete(`/media/${id}`);
      fetchData();
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-8 uppercase">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT SIDE: CONTROL PANEL */}
        <div className="space-y-8">
          {/* Categories Section */}
          <div className="p-4 border rounded shadow-sm">
            <h2 className="font-bold mb-4 flex items-center gap-2 text-sm uppercase">
              <Plus size={16} /> Add Category
            </h2>
            <form onSubmit={handleCreateCategory} className="flex gap-2 mb-4">
              <input
                className="border p-2 flex-1 text-sm rounded"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Wedding"
              />
              <button className="bg-black text-white px-4 py-2 text-xs font-bold rounded">
                ADD
              </button>
            </form>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <span
                  key={c._id}
                  className="bg-gray-100 px-3 py-1 text-[10px] uppercase font-bold rounded"
                >
                  {c.name}
                </span>
              ))}
            </div>
          </div>

          {/* Upload Section (UPDATED UI) */}
          <div className="p-6 border-2 border-blue-100 rounded-xl shadow-sm bg-blue-50/20">
            <h2 className="font-bold mb-4 flex items-center gap-2 text-sm uppercase text-blue-700">
              <Upload size={16} /> Step 1: Photo Details
            </h2>
            <form onSubmit={handleUpload} className="space-y-4">
              <input
                className="w-full border p-3 text-sm rounded bg-white"
                placeholder="Photo Title (Optional)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <select
                className="w-full border p-3 text-sm rounded bg-white"
                value={selectedCat}
                onChange={(e) => setSelectedCat(e.target.value)}
                required
              >
                <option value="">Select Category</option>
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>

              <h2 className="font-bold mt-6 mb-2 text-sm uppercase text-blue-700">
                Step 2: Choose File
              </h2>
              {/* THE BIG BOX FOR SELECTING FILES */}
              <div className="relative border-2 border-dashed border-blue-200 p-8 rounded-xl text-center bg-white hover:bg-blue-50 transition cursor-pointer">
                <input
                  type="file"
                  onChange={(e) => setFile(e.target.files[0])}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  required
                />
                <div className="flex flex-col items-center">
                  <Upload className="text-blue-400 mb-2" size={32} />
                  <p className="text-sm font-bold text-gray-700">
                    {file
                      ? `✅ Selected: ${file.name}`
                      : "CLICK HERE TO SELECT PHOTO"}
                  </p>
                  <p className="text-[10px] text-gray-400 mt-1">
                    Maximum size: 10MB
                  </p>
                </div>
              </div>

              <button
                disabled={loading}
                className={`w-full py-4 rounded font-bold text-sm uppercase transition ${
                  loading
                    ? "bg-gray-400"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                {loading
                  ? "Uploading to Cloud..."
                  : "Step 3: Upload to Gallery"}
              </button>
            </form>
          </div>
        </div>

        {/* RIGHT SIDE: GALLERY MANAGEMENT */}
        <div className="p-4 border rounded shadow-sm">
          <h2 className="font-bold mb-4 text-sm uppercase">
            Manage Photos ({media.length})
          </h2>
          <div className="grid grid-cols-3 gap-2 max-h-[600px] overflow-y-auto p-1">
            {media.map((m) => (
              <div
                key={m._id}
                className="relative group aspect-square rounded overflow-hidden shadow-sm"
              >
                <img
                  src={m.url}
                  className="w-full h-full object-cover transition duration-300 group-hover:scale-110"
                />
                <button
                  onClick={() => handleDelete(m._id)}
                  className="absolute top-1 right-1 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition shadow-lg"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
