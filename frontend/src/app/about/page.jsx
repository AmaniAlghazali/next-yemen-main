import Link from "next/link";
import { FaRocket, FaTrophy, FaSmile, FaProjectDiagram } from "react-icons/fa";

const stats = [
  { icon: FaRocket, value: "33+", label: "Years of Innovation" },
  { icon: FaProjectDiagram, value: "125+", label: "Projects Delivered" },
  { icon: FaTrophy, value: "26+", label: "Awards Won" },
  { icon: FaSmile, value: "99%", label: "Happy Clients" },
];

const About = () => {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-gray-950 border-b border-white/10">
        <div className="absolute inset-0 bg-linear-to-r from-emerald-500/5 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <p className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-2">
            About Us
          </p>
          <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            The Tale of Our Achievement Story
          </h1>
          <p className="mt-3 text-sm md:text-base text-gray-400 max-w-lg">
            Our achievement story is a testament to teamwork and perseverance.
            Together, we've overcome challenges, celebrated victories, and
            created a narrative of progress and success.
          </p>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {stats.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="p-6 rounded-2xl bg-gray-900/50 border border-white/10 hover:border-emerald-500/50 transition-all duration-300 text-center group"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-400/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-400/20 transition-colors">
                  <Icon className="text-emerald-400" size={22} />
                </div>
                <p className="text-3xl font-bold text-white mb-1">{value}</p>
                <p className="text-sm text-gray-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="bg-gray-950 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                Crafting Digital Excellence Since{" "}
                <span className="text-emerald-400">1993</span>
              </h2>
              <p className="text-sm text-gray-400 leading-relaxed">
                From humble beginnings to industry leaders, our journey has been
                defined by a relentless pursuit of innovation. We believe in
                creating digital experiences that not only meet expectations but
                exceed them.
              </p>
              <p className="text-sm text-gray-400 leading-relaxed">
                Every project we undertake is a partnership built on trust,
                creativity, and technical excellence. Our team brings together
                diverse perspectives united by a common goal: delivering
                extraordinary results.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-gray-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl transition-colors duration-200"
              >
                Explore Our Work
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-emerald-500/20 via-gray-900 to-gray-950 border border-white/10 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(52,211,153,0.1),transparent_50%)]" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 rounded-xl bg-gray-950/80 border border-white/10 backdrop-blur-sm">
                      <p className="text-2xl font-bold text-emerald-400">
                        200+
                      </p>
                      <p className="text-xs text-gray-400">Team Members</p>
                    </div>
                    <div className="p-4 rounded-xl bg-gray-950/80 border border-white/10 backdrop-blur-sm">
                      <p className="text-2xl font-bold text-emerald-400">50+</p>
                      <p className="text-xs text-gray-400">Global Partners</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gray-950 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-2">
              What We Stand For
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
              Our Core Values
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {[
              {
                title: "Innovation First",
                desc: "We push boundaries and embrace emerging technologies to create solutions that set new standards.",
              },
              {
                title: "Quality Craftsmanship",
                desc: "Every line of code, every pixel, and every interaction is crafted with meticulous attention to detail.",
              },
              {
                title: "Client Partnership",
                desc: "We don't just build for you — we build with you. Your vision guides every decision we make.",
              },
              {
                title: "Sustainable Growth",
                desc: "We build scalable solutions designed to grow and adapt alongside your business needs.",
              },
              {
                title: "Transparent Process",
                desc: "Open communication and clear timelines ensure you're always in the loop, never in the dark.",
              },
              {
                title: "Continuous Learning",
                desc: "The digital landscape evolves fast, and so do we. Constant learning keeps us ahead of the curve.",
              },
            ].map(({ title, desc }) => (
              <div
                key={title}
                className="p-6 rounded-2xl bg-gray-900/50 border border-white/10 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/5 transition-all duration-300"
              >
                <h3 className="text-sm font-bold text-white mb-2">{title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
