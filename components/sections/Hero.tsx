import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#0F172A]"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center animate-hero-zoom"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80')",
        }}
      />

      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(105deg, rgba(15,23,42,0.92) 40%, rgba(15,23,42,0.55) 100%)",
        }}
      />

      {/* Accent glow */}
      <div
        className="absolute -top-20 -right-20 w-[500px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(249,115,22,0.15) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-[5%] py-[100px]">
        {/* Badge */}
        <div className="animate-badge inline-flex items-center gap-2 bg-[rgba(249,115,22,0.15)] border border-[rgba(249,115,22,0.4)] text-[#FED7AA] rounded-full px-3.5 py-1.5 text-xs font-bold tracking-widest uppercase mb-6">
          ⚡ Licensed & Certified — Serving Since 2001
        </div>

        {/* Headline */}
        <h1
          className="animate-title text-[clamp(3rem,7vw,6rem)] font-black leading-none text-white mb-5 max-w-3xl"
          style={{ fontFamily: "Barlow Condensed, sans-serif" }}
        >
          Stay <span className="text-[#F97316]">Cool</span> All Summer.
          <br />
          Stay <span className="text-[#F97316]">Warm</span> All Winter.
        </h1>

        {/* Sub */}
        <p className="animate-sub text-lg text-white/72 leading-relaxed max-w-xl mb-9">
          Expert HVAC installation, repair, and maintenance for homes and
          businesses. Available 24/7 for emergencies — we're there when you
          need us most.
        </p>

        {/* CTAs */}
        <div className="animate-actions flex flex-wrap items-center gap-4 mb-14">
          <Link
            href="tel:+18005551234"
            className="inline-flex items-center gap-2 bg-[#F97316] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-[0_4px_20px_rgba(249,115,22,0.4)] hover:bg-[#EA580C] hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(249,115,22,0.5)] transition-all duration-200"
            style={{ fontFamily: "Barlow Condensed, sans-serif" }}
          >
            📞 Call Now — 24/7 Service
          </Link>
          <Link
            href="#services"
            className="inline-flex items-center gap-2 bg-transparent text-white border border-white/35 px-7 py-4 rounded-xl font-bold text-lg hover:border-white hover:bg-white/8 hover:-translate-y-0.5 transition-all duration-200"
            style={{ fontFamily: "Barlow Condensed, sans-serif" }}
          >
            🔍 View Services →
          </Link>
        </div>

        {/* Rating Badge */}
        <div className="animate-rating-bar inline-flex items-center gap-5 bg-white/8 border border-white/12 rounded-xl px-5 py-4">
          <div>
            <div className="text-yellow-400 text-base tracking-wide">★★★★★</div>
            <div className="text-white/85 text-sm mt-0.5">
              <strong className="text-white">4.9/5</strong> from 1,200+ reviews
            </div>
          </div>
          <div className="w-px h-9 bg-white/15" />
          <div>
            <div className="text-white font-bold text-base leading-tight">
              Google Guaranteed
            </div>
            <div className="text-white/65 text-xs mt-0.5">Top Rated Local Business</div>
          </div>
        </div>
      </div>
    </section>
  );
}
