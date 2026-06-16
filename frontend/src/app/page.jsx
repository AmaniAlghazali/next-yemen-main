"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AiOutlineShoppingCart, AiOutlineRight, AiOutlineStar } from "react-icons/ai";
import { FaShippingFast, FaShieldAlt, FaUndo } from "react-icons/fa";

const features = [
  { icon: FaShippingFast, title: "Free Shipping", desc: "On orders over $50" },
  { icon: FaShieldAlt, title: "Secure Payment", desc: "100% secure checkout" },
  { icon: FaUndo, title: "Easy Returns", desc: "30-day return policy" },
];

const categories = [
  { name: "Electronics", desc: "Cutting-edge gadgets & gear", href: "/products" },
  { name: "Clothing", desc: "Style that speaks volumes", href: "/products" },
  { name: "Home", desc: "Elevate your living space", href: "/products" },
  { name: "Accessories", desc: "The perfect finishing touch", href: "/products" },
];

export default function Home() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gray-950 min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(52,211,153,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(52,211,153,0.05),transparent_50%)]" />
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-2xl">
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-400/10 border border-emerald-400/20 mb-6 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-medium text-emerald-400">New collection available</span>
            </div>
            <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6 transition-all duration-700 delay-100 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
              Discover Premium{" "}
              <span className="bg-linear-to-r from-emerald-400 to-emerald-300 bg-clip-text text-transparent">
                Products
              </span>{" "}
              You'll Love
            </h1>
            <p className={`text-base md:text-lg text-gray-400 leading-relaxed mb-8 max-w-lg transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
              Curated collection of high-quality products designed to elevate
              your everyday life. From cutting-edge electronics to timeless
              fashion.
            </p>
            <div className={`flex flex-wrap gap-3 transition-all duration-700 delay-300 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-gray-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-emerald-500/25"
              >
                <AiOutlineShoppingCart size={18} />
                Shop Now
                <AiOutlineRight size={14} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-gray-300 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white rounded-xl transition-all duration-200"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-gray-950 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-8">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-center gap-4 p-4 rounded-xl bg-gray-900/50 border border-white/5">
                <div className="w-10 h-10 rounded-lg bg-emerald-400/10 flex items-center justify-center shrink-0">
                  <Icon className="text-emerald-400" size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{title}</p>
                  <p className="text-xs text-gray-400">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="bg-gray-950 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-2">
              Shop by Category
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              Explore Our Collections
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {categories.map(({ name, desc, href }) => (
              <Link
                key={name}
                href={href}
                className="group relative p-6 rounded-2xl bg-gray-900/50 border border-white/10 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/5 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-bl-[100px] group-hover:bg-emerald-500/10 transition-colors" />
                <div className="relative">
                  <div className="w-10 h-10 rounded-lg bg-emerald-400/10 flex items-center justify-center mb-4 group-hover:bg-emerald-400/20 transition-colors">
                    <AiOutlineStar className="text-emerald-400" size={18} />
                  </div>
                  <h3 className="text-base font-bold text-white mb-1 group-hover:text-emerald-400 transition-colors">
                    {name}
                  </h3>
                  <p className="text-sm text-gray-400">{desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gray-950 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="relative rounded-2xl bg-gradient-to-br from-emerald-500/10 via-gray-900 to-gray-950 border border-white/10 overflow-hidden p-8 md:p-12 text-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(52,211,153,0.05),transparent_60%)]" />
            <div className="relative">
              <p className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-2">
                Limited Time Offer
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Get 20% Off Your First Order
              </h2>
              <p className="text-sm text-gray-400 mb-8 max-w-md mx-auto">
                Sign up for our newsletter and receive an exclusive discount on
                your first purchase. No spam, just great deals.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-gray-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-emerald-500/25"
              >
                Start Shopping
                <AiOutlineRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
