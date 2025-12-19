import { Link } from "react-router-dom";
import { Camera } from "lucide-react"; // This gives us a nice camera icon

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-2">
            <Camera className="w-8 h-8 text-black" />
            <span className="font-bold text-xl tracking-tighter uppercase">
              Portfolio
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex gap-8 items-center font-medium text-sm uppercase tracking-widest">
            <Link to="/" className="hover:text-gray-500 transition">
              Home
            </Link>
            <Link to="/gallery" className="hover:text-gray-500 transition">
              Gallery
            </Link>
            <Link to="/login" className="hover:text-gray-500 transition">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
