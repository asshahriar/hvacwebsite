import { TRUST_ITEMS } from "@/lib/data";

export default function TrustBar() {
  return (
    <section
      id="trust"
      className="bg-[#EFF4FA] border-t border-b border-[#E2E8F0] py-7 px-[5%]"
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-around gap-6">
        {TRUST_ITEMS.map((item, i) => (
          <div
            key={i}
            className={`reveal reveal-delay-${i + 1} flex items-center gap-3 px-4 ${
              i > 0 ? "border-l border-[#E2E8F0] max-sm:border-l-0 max-sm:border-t max-sm:border-[#E2E8F0] max-sm:pt-4 max-sm:w-full" : "max-sm:w-full"
            }`}
          >
            <div className="w-[42px] h-[42px] rounded-[10px] bg-gradient-to-br from-[#F97316] to-[#EA580C] flex items-center justify-center text-lg flex-shrink-0">
              {item.icon}
            </div>
            <div>
              <div className="text-[#64748B] text-xs font-semibold uppercase tracking-widest">
                {item.label}
              </div>
              <div
                className="text-[#0F172A] text-xl font-black"
                style={{ fontFamily: "Barlow Condensed, sans-serif" }}
              >
                {item.value}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
