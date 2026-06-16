"use client"

import Link from "next/link";
import Image from "next/image";
import { AiOutlineShoppingCart, AiOutlineHeart } from "react-icons/ai";
import Rating from "./Rating";
import { useState } from "react";

export default function ProductCard({ product }) {
  const [imgSrc, setImgSrc] = useState(product.images[0]);

  return (
    <div className="group relative flex flex-col bg-gray-900/50 border border-white/10
      rounded-2xl overflow-hidden
      hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/5
      transition-all duration-300">
      {product.badge && (
        <span className="absolute top-3 left-3 z-10 px-2.5 py-1 text-xs font-bold text-gray-950 bg-emerald-400 rounded-full">
          {product.badge}
        </span>
      )}
      <button
        aria-label="Add to wishlist"
        className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center
          rounded-full bg-gray-950/70 text-gray-400 hover:text-red-400 hover:bg-gray-950
          transition-all duration-200 opacity-0 group-hover:opacity-100"
      >
        <AiOutlineHeart size={16} />
      </button>
      <Link href={`/products/${product.slug}`} className="block aspect-square bg-gray-800 overflow-hidden">
        <Image
          src={imgSrc}
          alt={product.name}
          width={400}
          height={400}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={() => setImgSrc("/images/1.jpg")}
        />
      </Link>
      <div className="flex flex-col gap-1.5 p-4 flex-1">
        <p className="text-xs font-medium text-emerald-400 uppercase tracking-wider">
          {product.category}
        </p>
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-sm font-semibold text-white leading-snug hover:text-emerald-400 transition-colors duration-200 line-clamp-2">
            {product.name}
          </h3>
        </Link>
        <Rating value={product.rating} count={product.reviews} size={12} />
        <div className="flex items-center gap-2 mt-auto pt-2">
          <span className="text-lg font-bold text-white">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-gray-500 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
      <div className="px-4 pb-4">
        <button className="w-full flex items-center justify-center gap-2 py-2.5 text-sm
          font-semibold text-gray-950 bg-emerald-400 hover:bg-emerald-300
          rounded-xl transition-all duration-200
          opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0">
          <AiOutlineShoppingCart size={16} />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
