import Link from "next/link";
import { AiOutlineShoppingCart } from "react-icons/ai";

export default function CartPage() {
  return (
    <section className="bg-gray-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
            <AiOutlineShoppingCart size={36} className="text-gray-500" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Your cart is empty</h1>
          <p className="text-sm text-gray-400 mb-8 max-w-sm">
            Looks like you haven&apos;t added anything yet. Browse our collection and find something you love.
          </p>
          <Link
            href="/products"
            className="px-6 py-3 text-sm font-semibold text-gray-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl transition-colors duration-200"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </section>
  );
}
