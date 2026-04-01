import { WHY_ITEMS } from "@/lib/data";

export default function WhyChooseUs() {
  return (
    <section id="why" className="bg-[#F8FAFC] py-24 px-[5%]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto reveal">
          <div className="text-[#F97316] text-xs font-bold tracking-[0.12em] uppercase mb-3">
            Why ArcticFlow
          </div>
          <h2
            className="text-[clamp(2.2rem,4vw,3.2rem)] font-black leading-[1.1] text-[#0F172A] mb-4"
            style={{ fontFamily: "Barlow Condensed, sans-serif" }}
          >
            The Difference You Can Feel
          </h2>
          <p className="text-[#475569] text-[1.05rem] leading-relaxed">
            We don't just fix equipment — we build lasting relationships with
            our customers through trust, quality, and results.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {WHY_ITEMS.map((item, i) => (
            <div
              key={i}
              className={`reveal reveal-delay-${i + 1} group bg-white rounded-2xl p-8 border border-[#E2E8F0] cursor-default transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_48px_rgba(15,23,42,0.1)] hover:border-[#DBEAFE]`}
            >
              <div
                className={`w-[52px] h-[52px] rounded-[14px] flex items-center justify-center text-2xl mb-5 ${
                  item.color === "orange"
                    ? "bg-[rgba(249,115,22,0.12)]"
                    : "bg-[rgba(59,130,246,0.12)]"
                }`}
              >
                {item.icon}
              </div>
              <h3
                className="text-[1.35rem] font-black text-[#0F172A] mb-2.5"
                style={{ fontFamily: "Barlow Condensed, sans-serif" }}
              >
                {item.title}
              </h3>
              <p className="text-[#475569] text-[0.9rem] leading-[1.65]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
