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
  const [loading, setLoading] = useState(false);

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
    if (!newName) return;
    await API.post("/category", { name: newName });
    setNewName("");
    fetchData();
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file || !selectedCat)
      return alert("Error: Please select a Category and a Photo first!");

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title || "Untitled");
    formData.append("categoryId", selectedCat);
    formData.append("type", "image");

    try {
      await API.post("/media/upload", formData);
      alert("✅ SUCCESS! Photo uploaded.");
      setFile(null);
      setTitle("");
      fetchData();
    } catch (err) {
      alert(
        "❌ FAILED: " + (err.response?.data?.msg || "Check your internet.")
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this photo?")) {
      await API.delete(`/media/${id}`);
      fetchData();
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white">
      <h1 className="text-3xl font-black mb-8 uppercase tracking-tighter">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-8">
          {/* Category Section */}
          <div className="p-4 border rounded-xl bg-gray-50">
            <h2 className="font-bold mb-4 flex items-center gap-2 text-sm uppercase">
              <Plus size={16} /> Add Category
            </h2>
            <form onSubmit={handleCreateCategory} className="flex gap-2">
              <input
                className="border p-2 flex-1 text-sm rounded"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Category Name"
              />
              <button className="bg-black text-white px-4 py-2 rounded font-bold text-xs">
                ADD
              </button>
            </form>
          </div>

          {/* UPLOAD SECTION (EASY VERSION) */}
          <div className="p-6 border-2 border-black rounded-2xl bg-white shadow-xl">
            <h2 className="font-bold mb-6 text-lg uppercase tracking-widest text-center">
              1. Select Category & Title
            </h2>
            <form onSubmit={handleUpload} className="space-y-4">
              <input
                className="w-full border-2 p-3 rounded-lg font-medium"
                placeholder="Photo Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <select
                className="w-full border-2 p-3 rounded-lg font-bold bg-yellow-50"
                value={selectedCat}
                onChange={(e) => setSelectedCat(e.target.value)}
                required
              >
                <option value="">-- CHOOSE CATEGORY --</option>
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>

              <h2 className="font-bold mt-8 mb-2 text-sm uppercase text-center">
                2. Click the box below to pick your photo
              </h2>

              {/* BIG FILE INPUT BOX */}
              <div className="relative border-4 border-dashed border-gray-300 p-10 rounded-xl text-center hover:border-black transition cursor-pointer bg-gray-50">
                <input
                  type="file"
                  onChange={(e) => setFile(e.target.files[0])}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  required
                />
                <div className="flex flex-col items-center pointer-events-none">
                  <Upload className="text-gray-400 mb-2" size={40} />
                  <p className="text-lg font-black text-black uppercase">
                    {file
                      ? `✅ SELECTED: ${file.name}`
                      : "CLICK HERE TO BROWSE COMPUTER"}
                  </p>
                </div>
              </div>

              <button
                disabled={loading}
                className={`w-full py-5 rounded-xl font-black text-lg uppercase shadow-lg transition-all ${
                  loading
                    ? "bg-gray-400"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                {loading ? "UPLOADING..." : "3. CLICK TO FINISH UPLOAD"}
              </button>
            </form>
          </div>
        </div>

        {/* Management Section */}
        <div className="p-4 border rounded-xl">
          <h2 className="font-bold mb-4 text-sm uppercase tracking-widest text-gray-400">
            Manage Photos ({media.length})
          </h2>
          <div className="grid grid-cols-3 gap-2 max-h-[600px] overflow-y-auto">
            {media.map((m) => (
              <div
                key={m._id}
                className="relative group aspect-square rounded-lg overflow-hidden border shadow-sm"
              >
                <img src={m.url} className="w-full h-full object-cover" />
                <button
                  onClick={() => handleDelete(m._id)}
                  className="absolute top-1 right-1 bg-red-600 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition"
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
