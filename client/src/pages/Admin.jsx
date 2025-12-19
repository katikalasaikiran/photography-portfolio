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
    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title);
    formData.append("categoryId", selectedCat);
    formData.append("type", "image");
    await API.post("/media/upload", formData);
    alert("Uploaded!");
    fetchData();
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
          {/* Categories */}
          <div className="p-4 border rounded shadow-sm">
            <h2 className="font-bold mb-4 flex items-center gap-2 text-sm uppercase">
              <Plus size={16} /> Add Category
            </h2>
            <form onSubmit={handleCreateCategory} className="flex gap-2 mb-4">
              <input
                className="border p-2 flex-1 text-sm"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Wedding"
              />
              <button className="bg-black text-white px-4 py-2 text-xs font-bold">
                ADD
              </button>
            </form>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <span
                  key={c._id}
                  className="bg-gray-100 px-3 py-1 text-[10px] uppercase font-bold"
                >
                  {c.name}
                </span>
              ))}
            </div>
          </div>

          {/* Upload */}
          <div className="p-4 border rounded shadow-sm">
            <h2 className="font-bold mb-4 flex items-center gap-2 text-sm uppercase">
              <Upload size={16} /> Upload Photo
            </h2>
            <form onSubmit={handleUpload} className="space-y-4">
              <input
                className="w-full border p-2 text-sm"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <select
                className="w-full border p-2 text-sm"
                value={selectedCat}
                onChange={(e) => setSelectedCat(e.target.value)}
              >
                <option value="">Select Category</option>
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <input
                type="file"
                onChange={(e) => setFile(e.target.files[0])}
                className="text-xs"
              />
              <button className="w-full bg-blue-600 text-white p-3 font-bold text-xs uppercase">
                Upload to Gallery
              </button>
            </form>
          </div>
        </div>

        {/* RIGHT SIDE: GALLERY MANAGEMENT */}
        <div className="p-4 border rounded shadow-sm">
          <h2 className="font-bold mb-4 text-sm uppercase">
            Manage Photos ({media.length})
          </h2>
          <div className="grid grid-cols-3 gap-2 max-h-[500px] overflow-y-auto">
            {media.map((m) => (
              <div key={m._id} className="relative group aspect-square">
                <img
                  src={m.url}
                  className="w-full h-full object-cover rounded"
                />
                <button
                  onClick={() => handleDelete(m._id)}
                  className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
