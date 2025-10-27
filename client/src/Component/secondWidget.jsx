import React, { useState, useRef } from "react";
import img1 from "../assets/photo1.avif";
import img2 from "../assets/photo2.avif";
import img3 from "../assets/photo3.avif";
import img4 from "../assets/photo4.avif";
import img5 from "../assets/photo5.avif";

const SecondWidget = () => {
  const [images, setImages] = useState([img1, img2, img3, img4, img5]);
  const scrollRef = useRef(null);

  const addImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const newImage = URL.createObjectURL(file);
      setImages([...images, newImage]);
    }
  };

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -250, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 250, behavior: "smooth" });
  };

  return (
    <div className="bg-[#1b2436] p-6 rounded-2xl shadow-2xl border border-[#2b354b]/40 w-full h-full flex flex-col justify-between">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-white px-4 py-2 bg-[#121a28] rounded-2xl shadow-inner">
          Gallery
        </h2>

        <div className="flex items-center gap-3">
          <label className="relative cursor-pointer bg-[#28364d] hover:bg-[#32466b] text-white text-sm font-medium px-5 py-2 rounded-full transition-all shadow-md hover:shadow-lg">
            + Add Image
            <input
              type="file"
              accept="image/*"
              onChange={addImage}
              className="hidden"
            />
          </label>

          <button
            onClick={scrollLeft}
            className="w-9 h-9 rounded-full bg-[#28364d] hover:bg-[#32466b] flex items-center justify-center text-white text-lg shadow-md hover:shadow-lg transition-all"
          >
            ←
          </button>

          <button
            onClick={scrollRight}
            className="w-9 h-9 rounded-full bg-[#28364d] hover:bg-[#32466b] flex items-center justify-center text-white text-lg shadow-md hover:shadow-lg transition-all"
          >
            →
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex space-x-5 overflow-x-auto pb-3 select-none no-scrollbar"
      >
        {images.map((src, i) => (
          <div
            key={i}
            className="shrink-0 w-48 h-36 bg-[#222d3f] rounded-2xl overflow-hidden relative shadow-md 
                       transform transition-all duration-500 hover:-translate-y-2 hover:scale-105 hover:shadow-2xl"
          >
            <img
              src={src}
              alt="gallery"
              className="w-full h-full object-cover rounded-2xl transform transition-transform duration-500 hover:scale-110"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SecondWidget;
