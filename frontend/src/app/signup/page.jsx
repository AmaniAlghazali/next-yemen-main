"use client";

import { useState } from "react";
import Link from "next/link";
import { AiOutlineUser, AiOutlineMail, AiOutlineLock, AiOutlineEye, AiOutlineEyeInvisible, AiOutlineCheck } from "react-icons/ai";
import { FaLinkedin, FaGithub } from "react-icons/fa";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", agree: false });

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <section className="relative bg-gray-950 min-h-screen flex items-center justify-center py-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(52,211,153,0.06),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(52,211,153,0.04),transparent_50%)]" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-3xl" />

      <div className="relative w-full max-w-md mx-4">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 group mb-6">
            <span className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-gray-950 font-black text-lg">
              E
            </span>
            <span className="text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors">
              Estore
            </span>
          </Link>
          <h1 className="text-2xl font-bold text-white">Create an account</h1>
          <p className="text-sm text-gray-400 mt-1">
            Join us and start shopping today
          </p>
        </div>

        {/* Card */}
        <div className="p-6 md:p-8 rounded-2xl bg-gray-900/50 border border-white/10 backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <AiOutlineUser size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
                Email
              </label>
              <div className="relative">
                <AiOutlineMail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <AiOutlineLock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Create a strong password"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                >
                  {showPassword ? <AiOutlineEyeInvisible size={16} /> : <AiOutlineEye size={16} />}
                </button>
              </div>
            </div>

            {/* Password Requirements */}
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <p className="text-xs font-medium text-gray-400 mb-2">Password must:</p>
              <ul className="space-y-1">
                {[
                  "Be at least 8 characters",
                  "Include a lowercase letter",
                  "Include an uppercase letter",
                  "Include a number",
                ].map((req) => (
                  <li key={req} className="flex items-center gap-1.5 text-xs text-gray-500">
                    <AiOutlineCheck size={12} className="text-emerald-400 shrink-0" />
                    {req}
                  </li>
                ))}
              </ul>
            </div>

            <label className="flex items-start gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.agree}
                onChange={(e) => setForm({ ...form, agree: e.target.checked })}
                className="w-4 h-4 rounded border-white/10 bg-white/5 text-emerald-400 focus:ring-emerald-400 focus:ring-offset-0 mt-0.5 shrink-0"
              />
              <span className="text-sm text-gray-400">
                I agree to the{" "}
                <button type="button" className="text-emerald-400 hover:text-emerald-300 transition-colors">
                  Terms of Service
                </button>{" "}
                and{" "}
                <button type="button" className="text-emerald-400 hover:text-emerald-300 transition-colors">
                  Privacy Policy
                </button>
              </span>
            </label>

            <button
              type="submit"
              className="w-full py-2.5 text-sm font-semibold text-gray-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-emerald-500/25"
            >
              Create Account
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center">
              <span className="px-3 text-xs text-gray-500 bg-gray-900">or continue with</span>
            </div>
          </div>

          {/* Social Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <a
              href="https://www.linkedin.com/in/amani-alghazali-b43994309"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-300 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white rounded-xl transition-all duration-200"
            >
              <FaLinkedin size={16} />
              LinkedIn
            </a>
            <a
              href="https://github.com/AmaniAlghazali"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-300 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white rounded-xl transition-all duration-200"
            >
              <FaGithub size={16} />
              GitHub
            </a>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-400 mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </section>
  );
}
