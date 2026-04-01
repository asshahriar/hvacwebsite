import Link from "next/link";

export default function CtaSection() {
  return (
    <section
      id="cta"
      className="relative py-24 px-[5%] text-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #EA580C 0%, #F97316 40%, #FB923C 100%)",
      }}
    >
      {/* Glow accent */}
      <div
        className="absolute -top-[120px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 60%)",
        }}
      />

      <div className="relative max-w-2xl mx-auto reveal">
        <div className="text-white/70 text-xs font-bold tracking-[0.12em] uppercase mb-3">
          Limited Time Offer
        </div>
        <h2
          className="text-[clamp(2.4rem,5vw,3.8rem)] font-black leading-[1.05] text-white mb-5"
          style={{ fontFamily: "Barlow Condensed, sans-serif" }}
        >
          Ready for Perfect Indoor Comfort?
        </h2>
        <p className="text-white/82 text-[1.1rem] leading-relaxed mb-10">
          Call now and get a FREE system inspection + $50 off your first
          service. Our team is standing by 24/7 — no wait times, no call
          centers.
        </p>
        <Link
          href="tel:+18005551234"
          className="inline-flex items-center gap-2.5 bg-white text-[#EA580C] px-10 py-[18px] rounded-xl font-black text-xl shadow-[0_6px_24px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-[0_12px_36px_rgba(0,0,0,0.2)] transition-all duration-200"
          style={{ fontFamily: "Barlow Condensed, sans-serif" }}
        >
          📞 Call (800) 555-1234 — Free Quote
        </Link>
        <p className="mt-5 text-white/65 text-[0.85rem]">
          ✓ No obligation &nbsp;·&nbsp; ✓ Same-day availability &nbsp;·&nbsp; ✓ Upfront pricing
        </p>
      </div>
    </section>
  );
}
