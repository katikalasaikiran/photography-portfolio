import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/api";
import { Text } from "lucide-react";

export default function Home() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    API.get("/category").then((res) => setCategories(res.data));
  }, []);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <div className="relative h-[80vh] flex items-center justify-center bg-gray-900">
        <img
          src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=2071"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
          alt="Hero"
        />
        <div className="relative text-center text-white px-4">
          <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-4">
            THE LOKESH PRAJAPATHI
          </h1>
          <p className="text-lg md:text-xl uppercase tracking-[0.3em] mb-8 font-light">
            Capturing life's moments & stylish visions <br />
            Fashion, Product & Wedding Photography. Let's <br />
            create something beautiful
            <h5 class="font-extrabold text-black-600 text-xl tracking-wide">
              9100441427
            </h5> 
          </p>
          <Link
            to="/gallery"
            className="bg-white text-black px-8 py-4 font-bold uppercase tracking-widest hover:bg-gray-200 transition"
          >
            View My Work
          </Link>
        </div>
      </div>

      {/* 2. SERVICES / PRICING SECTION */}
      <div className="max-w-7xl mx-auto py-20 px-8">
        <h2 className="text-3xl font-bold uppercase tracking-tighter text-center mb-16 underline underline-offset-8">
          Services & Investment
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center p-8 border border-gray-100 rounded-2xl hover:shadow-lg transition">
            <h3 className="text-xl font-bold uppercase tracking-widest mb-2"></h3>
            <p className="text-black-500 font-light text-sm mb-6">
              Emotions through Photos
            </p>
            <p className="text-2xl font-light tracking-tighter text-black">
              {"Contact for 9100441427"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
