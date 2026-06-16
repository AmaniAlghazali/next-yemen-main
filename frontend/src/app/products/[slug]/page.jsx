"use client"

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import ProductCard from "../../components/ProductCard";
import Rating from "../../components/Rating";
import {
  AiOutlineShoppingCart,
  AiOutlineHeart,
  AiOutlineShareAlt,
  AiOutlineCheck,
  AiOutlineClose,
  AiOutlineMinus,
  AiOutlinePlus,
  AiOutlineSwap,
} from "react-icons/ai";
import { FaShippingFast } from "react-icons/fa";
import { MdVerified } from "react-icons/md";

function mapApiProduct(item) {
  const slug = item.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return {
    id: item.id,
    name: item.title,
    slug,
    price: item.price,
    description: item.description,
    category: item.category
      .replace(/'/g, "")
      .replace(/\s+/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase()),
    images: [item.image],
    rating: item.rating.rate,
    reviews: item.rating.count,
    originalPrice: null,
    badge: null,
    colors: null,
    sizes: null,
    inStock: true,
  };
}

const sectionHeading = "text-xs font-semibold text-white uppercase tracking-widest mb-3";

const reviewsData = [
  {
    id: 1,
    name: "Alex M.",
    rating: 5,
    date: "2 months ago",
    text: "Absolutely love this product! The quality exceeded my expectations. Would highly recommend to anyone looking for premium quality.",
    verified: true,
  },
  {
    id: 2,
    name: "Jordan K.",
    rating: 4,
    date: "1 month ago",
    text: "Great product for the price. Shipping was fast and packaging was excellent. Only minor issue is the color is slightly different from the photos.",
    verified: true,
  },
  {
    id: 3,
    name: "Sam T.",
    rating: 5,
    date: "3 weeks ago",
    text: "Bought this as a gift and they loved it. The craftsmanship is outstanding and it looks even better in person.",
    verified: false,
  },
];

export default function ProductDetailPage() {
  const params = useParams();
  const [product, setProduct] = useState(null);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        const mapped = data.map(mapApiProduct);
        setAllProducts(mapped);
        setProduct(mapped.find((p) => p.slug === params.slug) || null);
      } catch {
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [params.slug]);

  if (loading) {
    return (
      <section className="bg-gray-950 min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-center">
          <div className="w-16 h-16 rounded-2xl bg-white/5 mx-auto mb-4" />
          <div className="h-4 w-48 bg-white/5 rounded mx-auto" />
        </div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="bg-gray-950 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Product not found</h2>
          <p className="text-gray-400 mb-6">This product might have been removed or doesn&apos;t exist.</p>
          <Link href="/products" className="px-5 py-2.5 text-sm font-semibold text-gray-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl transition-colors duration-200">
            Browse Products
          </Link>
        </div>
      </section>
    );
  }

  const related = allProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <>
      {/* Breadcrumb */}
      <section className="bg-gray-950 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
            <Link href="/" className="hover:text-emerald-400 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-emerald-400 transition-colors">Products</Link>
            <span>/</span>
            <span className="text-gray-300 truncate">{product.name}</span>
          </nav>
        </div>
      </section>

      {/* Product Detail */}
      <section className="bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {/* Image Gallery */}
            <div className="flex flex-col gap-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-900 border border-white/10">
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  width={700}
                  height={700}
                  className="w-full h-full object-cover"
                  priority
                />
                {product.badge && (
                  <span className="absolute top-4 left-4 px-3 py-1 text-xs font-bold text-gray-950 bg-emerald-400 rounded-full">
                    {product.badge}
                  </span>
                )}
              </div>
              {product.images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`relative w-16 h-16 md:w-20 md:h-20 shrink-0 rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                        i === selectedImage
                          ? "border-emerald-400"
                          : "border-white/10 hover:border-white/30"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} thumbnail ${i + 1}`}
                        width={100}
                        height={100}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <p className="text-xs font-semibold text-emerald-400 uppercase tracking-widest">
                  {product.category}
                </p>
                <h1 className="text-2xl md:text-3xl font-bold text-white leading-tight">
                  {product.name}
                </h1>
                <Rating value={product.rating} count={product.reviews} size={14} />
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-white">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <span className="text-lg text-gray-500 line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
                {product.originalPrice && (
                  <span className="text-xs font-semibold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full">
                    Save {Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-gray-400 leading-relaxed">
                {product.description}
              </p>

              {/* Stock Status */}
              <div className="flex items-center gap-2">
                {product.inStock ? (
                  <>
                    <AiOutlineCheck size={16} className="text-emerald-400" />
                    <span className="text-sm text-emerald-400 font-medium">In Stock</span>
                  </>
                ) : (
                  <>
                    <AiOutlineClose size={16} className="text-red-400" />
                    <span className="text-sm text-red-400 font-medium">Out of Stock</span>
                  </>
                )}
              </div>

              {/* Color Selector */}
              {product.colors && (
                <div>
                  <h4 className={sectionHeading}>
                    Color {selectedColor && <span className="text-gray-400 font-normal normal-case">— {selectedColor}</span>}
                  </h4>
                  <div className="flex gap-2.5">
                    {product.colors.map(color => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`w-8 h-8 rounded-full border-2 transition-all duration-200 ${
                          selectedColor === color
                            ? "border-emerald-400 scale-110"
                            : "border-white/20 hover:border-white/40"
                        }`}
                        style={{ backgroundColor: color }}
                        aria-label={`Color ${color}`}
                        title={color}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selector */}
              {product.sizes && (
                <div>
                  <h4 className={sectionHeading}>
                    Size {selectedSize && <span className="text-gray-400 font-normal normal-case">— {selectedSize}</span>}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 text-sm font-medium rounded-lg border transition-all duration-200 ${
                          selectedSize === size
                            ? "bg-emerald-400 text-gray-950 border-emerald-400"
                            : "bg-white/5 text-gray-300 border-white/10 hover:border-white/30 hover:text-white"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity + Add to Cart */}
              <div className="flex items-center gap-4">
                <div className="flex items-center bg-white/5 border border-white/10 rounded-xl">
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="p-3 text-gray-400 hover:text-white transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <AiOutlineMinus size={16} />
                  </button>
                  <span className="w-12 text-center text-sm font-semibold text-white">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(q => q + 1)}
                    className="p-3 text-gray-400 hover:text-white transition-colors"
                    aria-label="Increase quantity"
                  >
                    <AiOutlinePlus size={16} />
                  </button>
                </div>
                <button
                  disabled={!product.inStock}
                  className="flex-1 flex items-center justify-center gap-2 py-3 text-sm
                    font-semibold text-gray-950 bg-emerald-400 hover:bg-emerald-300
                    disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed
                    rounded-xl transition-all duration-200"
                >
                  <AiOutlineShoppingCart size={18} />
                  Add to Cart
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-4 py-2 text-sm
                  text-gray-400 hover:text-white bg-white/5 border border-white/10
                  rounded-xl hover:bg-white/10 transition-all duration-200">
                  <AiOutlineHeart size={15} />
                  Add to Wishlist
                </button>
                <button className="flex items-center gap-2 px-4 py-2 text-sm
                  text-gray-400 hover:text-white bg-white/5 border border-white/10
                  rounded-xl hover:bg-white/10 transition-all duration-200">
                  <AiOutlineShareAlt size={15} />
                  Share
                </button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-white/10">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
                  <FaShippingFast size={18} className="text-emerald-400 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-white">Free Shipping</p>
                    <p className="text-[11px] text-gray-500">On orders over $50</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
                  <MdVerified size={18} className="text-emerald-400 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-white">2 Year Warranty</p>
                    <p className="text-[11px] text-gray-500">Full coverage</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
                  <AiOutlineSwap size={18} className="text-emerald-400 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-white">30-Day Returns</p>
                    <p className="text-[11px] text-gray-500">No questions asked</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-gray-950 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-xl font-bold text-white mb-8">Customer Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reviewsData.map(review => (
              <div key={review.id} className="p-5 rounded-2xl bg-gray-900/50 border border-white/10">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-emerald-400/20 flex items-center justify-center">
                      <span className="text-xs font-bold text-emerald-400">
                        {review.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{review.name}</p>
                      <p className="text-[11px] text-gray-500">{review.date}</p>
                    </div>
                  </div>
                  {review.verified && (
                    <MdVerified size={16} className="text-emerald-400" title="Verified Purchase" />
                  )}
                </div>
                <Rating value={review.rating} size={12} />
                <p className="text-sm text-gray-400 mt-3 leading-relaxed">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="bg-gray-950 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-1">
                  You might also like
                </p>
                <h2 className="text-xl font-bold text-white">Related Products</h2>
              </div>
              <Link
                href="/products"
                className="text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                View All
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {related.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

