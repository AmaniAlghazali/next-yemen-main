"use client";

import React, { useState } from "react";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "", method: "email" });

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-gray-950 border-b border-white/10">
        <div className="absolute inset-0 bg-linear-to-r from-emerald-500/5 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <p className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-2">
            Get in Touch
          </p>
          <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Contact Us
          </h1>
          <p className="mt-3 text-sm md:text-base text-gray-400 max-w-lg">
            Have a question, feedback, or project in mind? We'd love to hear
            from you. Reach out and our team will get back to you promptly.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
            {/* Contact Info Cards */}
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-gray-900/50 border border-white/10">
                <h2 className="text-lg font-bold text-white mb-6">
                  Contact Information
                </h2>
                <div className="space-y-4">
                  {[
                    { icon: MdPhone, label: "Phone", value: "+1 (800) 123-4567" },
                    { icon: MdEmail, label: "Email", value: "support@estore.com" },
                    { icon: MdLocationOn, label: "Address", value: "123 Market St, New York, NY" },
                  ].map(({ icon: Icon, label, value }) => (
                    <div
                      key={label}
                      className="flex items-start gap-3 p-4 rounded-xl bg-gray-950/50 border border-white/5 hover:border-emerald-500/30 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-lg bg-emerald-400/10 flex items-center justify-center shrink-0">
                        <Icon className="text-emerald-400" size={18} />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {label}
                        </p>
                        <p className="text-sm text-white mt-0.5">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-gray-900/50 border border-white/10">
                <h2 className="text-lg font-bold text-white mb-4">
                  Business Hours
                </h2>
                <div className="space-y-2 text-sm">
                  {[
                    { day: "Mon - Fri", hours: "9:00 AM - 6:00 PM" },
                    { day: "Saturday", hours: "10:00 AM - 4:00 PM" },
                    { day: "Sunday", hours: "Closed" },
                  ].map(({ day, hours }) => (
                    <div key={day} className="flex justify-between py-2 border-b border-white/5 last:border-0">
                      <span className="text-gray-400">{day}</span>
                      <span className="text-white font-medium">{hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="p-6 md:p-8 rounded-2xl bg-gray-900/50 border border-white/10">
              <h2 className="text-lg font-bold text-white mb-6">
                Send Us A Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
                    Preferred method of communication
                  </label>
                  <div className="flex gap-4">
                    {["email", "phone"].map((m) => (
                      <label
                        key={m}
                        className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm cursor-pointer transition-all ${
                          form.method === m
                            ? "bg-emerald-400/10 border-emerald-400 text-emerald-400"
                            : "bg-white/5 border-white/10 text-gray-400 hover:border-white/30"
                        }`}
                      >
                        <input
                          type="radio"
                          name="method"
                          value={m}
                          checked={form.method === m}
                          onChange={(e) => setForm({ ...form, method: e.target.value })}
                          className="hidden"
                        />
                        {m === "email" ? "Email" : "Phone"}
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can we help you?"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 text-sm font-semibold text-gray-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl transition-colors duration-200"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
