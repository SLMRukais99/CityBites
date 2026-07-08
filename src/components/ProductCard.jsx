import React from "react";
import { getFullImageUrl } from "../services/getFullImageUrl";
import { ShoppingBag, Eye } from "lucide-react";

export default function ProductCard({ product }) {
  const price = product.discount_price || product.price;
  const original = product.discount_price ? product.price : null;

  // Ensure sizes are an array
  const sizes = Array.isArray(product.sizes)
    ? product.sizes
    : product.sizes
    ? product.sizes.split(",")
    : [];

  // WhatsApp link
  const waNumber = import.meta.env.VITE_WHATSAPP_NUMBER || null;
  const waLink = waNumber
    ? `https://wa.me/${waNumber}?text=${encodeURIComponent(
        "Hi, I am interested in " + product.title
      )}`
    : "#";

  // Product image
  const imgSrc = product?.image_url
    ? getFullImageUrl(product.image_url)
    : "/product-placeholder.jpg";

  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden border border-gray-200 transition-all duration-500 hover:shadow-2xl hover:shadow-black/10 hover:-translate-y-2">
      
      {/* Image container with overlay */}
      <div className="relative h-64 overflow-hidden bg-gray-50">
        <img
          src={imgSrc}
          alt={product.title}
          className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110"
        />

        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Quick view button */}
        <button className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2.5 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:scale-110 shadow-lg">
          <Eye size={18} className="text-gray-900" />
        </button>
      </div>

      {/* Content section */}
      <div className="p-5">
        {/* Title */}
        <h4 className="font-bold text-gray-900 text-lg mb-2 line-clamp-1 group-hover:text-black transition-colors">
          {product.title}
        </h4>

        {/* Description */}
        <p className="text-sm text-gray-500 mb-4 line-clamp-2 leading-relaxed">
          {product.description?.slice(0, 80) || "Premium quality menswear"}
        </p>

        {/* Price section */}
        <div className="flex items-baseline gap-2.5 mb-3">
          <div className="text-2xl font-bold text-gray-900">
            ${Number(price).toFixed(2)}
          </div>
          {original && (
            <div className="text-base line-through text-gray-400 font-medium">
              ${Number(original).toFixed(2)}
            </div>
          )}
        </div>

        {/* Full sizes list */}
        <div className="mt-3 text-sm text-gray-400">
          Sizes: {sizes && sizes.length ? sizes.join(", ") : "—"}
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 mt-4">
          <a
            href={waLink}
            target="_blank"
            rel="noreferrer"
            className="flex-1 flex items-center justify-center gap-2 bg-black text-white px-4 py-3 rounded-xl font-medium text-sm transition-all duration-300 hover:bg-gray-900 hover:shadow-lg hover:shadow-black/20 group/btn"
          >
            <ShoppingBag size={16} className="transition-transform group-hover/btn:scale-110" />
            Order Now
          </a>
        </div>
      </div>

      {/* Subtle corner accent */}
      <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-gray-100 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </div>
  );
}
