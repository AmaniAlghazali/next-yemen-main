"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Rating from "../components/Rating";
import { AiOutlineShoppingCart } from "react-icons/ai";

export default function ListProductCard({ product }) {
  const [imgSrc, setImgSrc] = useState(product.images[0]);

  return (
    <div className="flex gap-4 md:gap-6 bg-gray-900/50 border border-white/10 rounded-2xl p-3 md:p-4 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/5 transition-all duration-300">
      <div className="relative w-28 h-28 md:w-36 md:h-36 shrink-0 rounded-xl overflow-hidden bg-gray-800">
        {product.badge && (
          <span className="absolute top-2 left-2 z-10 px-2 py-0.5 text-[10px] font-bold text-gray-950 bg-emerald-400 rounded-full">
            {product.badge}
          </span>
        )}
        <Link href={`/products/${product.slug}`}>
          <Image
            src={imgSrc}
            alt={product.name}
            width={200}
            height={200}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
            onError={() => setImgSrc("/images/1.jpg")}
          />
        </Link>
      </div>
      <div className="flex flex-col gap-1.5 flex-1 min-w-0 py-1">
        <p className="text-[11px] font-medium text-emerald-400 uppercase tracking-wider">{product.category}</p>
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-sm font-semibold text-white leading-snug hover:text-emerald-400 transition-colors duration-200 line-clamp-1">{product.name}</h3>
        </Link>
        <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed hidden sm:block">{product.description}</p>
        <Rating value={product.rating} count={product.reviews} size={11} />
        <div className="flex items-center gap-2 mt-auto pt-1">
          <span className="text-base font-bold text-white">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="text-xs text-gray-500 line-through">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>
        <button className="mt-2 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-gray-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors duration-200 self-start px-4">
          <AiOutlineShoppingCart size={13} />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
