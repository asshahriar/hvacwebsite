import { SERVICES } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="bg-[#0F172A] py-24 px-[5%]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-14 gap-6">
          <div className="reveal">
            <div className="text-[#FB923C] text-xs font-bold tracking-[0.12em] uppercase mb-3">
              Our Services
            </div>
            <h2
              className="text-[clamp(2.2rem,4vw,3.2rem)] font-black leading-[1.1] text-white"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Everything HVAC,
              <br />
              Done Right.
            </h2>
          </div>
          <div className="reveal reveal-delay-2">
            <p className="text-white/70 text-[1.05rem] leading-relaxed max-w-sm">
              From emergency repairs to full system installations — we handle
              every aspect of your home and commercial comfort needs.
            </p>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => (
            <div
              key={i}
              className={`service-card reveal reveal-delay-${(i % 3) + 1} relative rounded-2xl overflow-hidden cursor-pointer shadow-[0_8px_32px_rgba(0,0,0,0.25)]`}
              style={{ aspectRatio: "3/4" }}
            >
              {/* Background image */}
              <div
                className="service-bg absolute inset-0 bg-cover bg-center transition-transform duration-[550ms] ease-[cubic-bezier(.22,.68,0,1.2)]"
                style={{ backgroundImage: `url('${service.image}')` }}
              />

              {/* Gradient overlay */}
              <div
                className="service-overlay absolute inset-0 transition-all duration-300"
                style={{
                  background:
                    "linear-gradient(to top, rgba(15,23,42,0.92) 0%, rgba(15,23,42,0.3) 60%, transparent 100%)",
                }}
              />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-7">
                <span className="inline-block bg-[#F97316] text-white text-[0.7rem] font-bold tracking-widest uppercase px-2.5 py-1 rounded mb-2.5">
                  {service.tag}
                </span>
                <h3
                  className="text-[1.6rem] font-black text-white leading-tight mb-2"
                  style={{ fontFamily: "Barlow Condensed, sans-serif" }}
                >
                  {service.title}
                </h3>
                <p
                  className="service-desc text-[0.88rem] text-white/65 leading-[1.55] overflow-hidden transition-all duration-300"
                  style={{ maxHeight: 0 }}
                >
                  {service.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
