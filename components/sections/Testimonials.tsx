import { TESTIMONIALS } from "@/lib/data";

const avatarColors: Record<string, string> = {
  blue: "linear-gradient(135deg, #3B82F6, #1D4ED8)",
  orange: "linear-gradient(135deg, #F97316, #EA580C)",
  green: "linear-gradient(135deg, #10B981, #059669)",
};

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-24 px-[5%]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-14 reveal">
          <div className="text-[#F97316] text-xs font-bold tracking-[0.12em] uppercase mb-3">
            Testimonials
          </div>
          <h2
            className="text-[clamp(2.2rem,4vw,3.2rem)] font-black leading-[1.1] text-[#0F172A] mb-4"
            style={{ fontFamily: "Barlow Condensed, sans-serif" }}
          >
            What Our Customers Say
          </h2>
          <p className="text-[#475569] text-[1.05rem] leading-relaxed">
            Real reviews from real homeowners who've experienced the ArcticFlow
            difference.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className={`reveal reveal-delay-${i + 1} group bg-[#F8FAFC] rounded-2xl p-7 border border-[#E2E8F0] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(15,23,42,0.08)]`}
            >
              {/* Stars */}
              <div className="text-yellow-400 text-[0.9rem] mb-4 tracking-wide">
                ★★★★★
              </div>

              {/* Quote */}
              <p className="text-[#475569] text-[0.95rem] leading-[1.7] italic mb-5">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-[42px] h-[42px] rounded-full flex items-center justify-center text-white font-bold text-[0.95rem] flex-shrink-0"
                  style={{ background: avatarColors[t.color] }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="font-semibold text-[0.9rem] text-[#0F172A]">
                    {t.name}
                  </div>
                  <div className="text-[#64748B] text-[0.8rem]">{t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
