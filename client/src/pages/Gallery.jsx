import { useEffect, useState } from "react";
import API from "../api/api";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function Gallery() {
  const [media, setMedia] = useState([]);
  const [index, setIndex] = useState(-1); // -1 means lightbox is closed

  useEffect(() => {
    const fetchMedia = async () => {
      try {
        const res = await API.get("/media");
        setMedia(res.data);
      } catch (err) {
        console.error("Error fetching gallery", err);
      }
    };
    fetchMedia();
  }, []);

  // Prepare images for the lightbox format
  const slides = media.map((item) => ({ src: item.url }));

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-8">
      <h1 className="text-4xl font-bold mb-10 tracking-tighter uppercase text-center">
        Portfolio
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {media.map((item, i) => (
          <div
            key={item._id}
            onClick={() => setIndex(i)} // Open lightbox at this image index
            className="group relative overflow-hidden bg-gray-100 rounded-lg shadow-md cursor-pointer"
          >
            <div className="aspect-[4/5] w-full overflow-hidden">
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 text-white">
              <h3 className="text-lg font-bold uppercase tracking-tighter">
                {item.title}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* The Lightbox Component */}
      <Lightbox
        index={index}
        open={index >= 0}
        close={() => setIndex(-1)}
        slides={slides}
      />

      {media.length === 0 && (
        <div className="text-center p-20 text-gray-400">No photos found.</div>
      )}
    </div>
  );
}
