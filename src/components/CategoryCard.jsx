import React from "react";
import { getFullImageUrl } from "../services/getFullImageUrl";

export default function CategoryCard({ category, active, onClick }) {
  const src = category?.image_url
    ? getFullImageUrl(category.image_url)
    : "/category-placeholder.jpg";

  return (
    <button
      onClick={onClick}
      className={`
        group relative overflow-hidden rounded-2xl
        transition-all duration-500 ease-out
        ${active 
          ? "ring-2 ring-black shadow-2xl scale-105" 
          : "ring-1 ring-gray-200 hover:ring-gray-400 hover:scale-102"
        }
        focus:outline-none focus:ring-2 focus:ring-black
      `}
      aria-pressed={!!active}
    >
      {/* Image with overlay */}
      <div className="relative h-40 w-full overflow-hidden bg-gray-100">
        <img
          src={src}
          alt={category.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        
        {/* Gradient overlay */}
        <div className={`
          absolute inset-0 transition-opacity duration-500
          ${active 
            ? "bg-gradient-to-t from-black/80 via-black/40 to-transparent" 
            : "bg-gradient-to-t from-black/60 via-black/20 to-transparent group-hover:from-black/70"
          }
        `} />

        {/* Active indicator */}
        {active && (
          <div className="absolute top-3 right-3 w-3 h-3 bg-white rounded-full shadow-lg animate-pulse" />
        )}
      </div>

      {/* Category name */}
      <div className={`
        absolute bottom-0 left-0 right-0 p-4
        transition-all duration-300
      `}>
        <h3 className={`
          font-semibold text-center transition-all duration-300
          ${active 
            ? "text-white text-lg" 
            : "text-white text-base group-hover:text-lg"
          }
        `}>
          {category.name}
        </h3>
        
        {/* Underline accent */}
        <div className={`
          mx-auto mt-2 h-0.5 bg-white transition-all duration-300
          ${active ? "w-16" : "w-0 group-hover:w-12"}
        `} />
      </div>
    </button>
  );
}