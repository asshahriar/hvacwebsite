import { PROCESS_STEPS } from "@/lib/data";

export default function Process() {
  return (
    <section id="process" className="bg-[#0F172A] py-24 px-[5%]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto reveal">
          <div className="text-[#FB923C] text-xs font-bold tracking-[0.12em] uppercase mb-3">
            How It Works
          </div>
          <h2
            className="text-[clamp(2.2rem,4vw,3.2rem)] font-black leading-[1.1] text-white mb-4"
            style={{ fontFamily: "Barlow Condensed, sans-serif" }}
          >
            Service in 3 Simple Steps
          </h2>
          <p className="text-white/55 text-[1.05rem] leading-relaxed">
            Getting your HVAC issue resolved is fast and hassle-free with our
            streamlined process.
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-0 mt-14">
          {/* Connector line — desktop only */}
          <div
            className="hidden lg:block absolute top-9 left-[calc(16.6%+36px)] right-[calc(16.6%+36px)] h-[2px] opacity-40"
            style={{
              background:
                "linear-gradient(to right, #F97316, #3B82F6, #F97316)",
            }}
          />

          {PROCESS_STEPS.map((step, i) => (
            <div
              key={i}
              className={`reveal reveal-delay-${i + 1} text-center px-8`}
            >
              {/* Number circle */}
              <div
                className="w-[72px] h-[72px] rounded-full border-2 border-[rgba(249,115,22,0.3)] bg-[#0F172A] flex items-center justify-center mx-auto mb-6 relative z-10 text-[#F97316] text-3xl font-black"
                style={{
                  fontFamily: "Barlow Condensed, sans-serif",
                  background: "rgba(249,115,22,0.1)",
                  backgroundColor: "#0F172A",
                }}
              >
                <span
                  style={{
                    fontFamily: "Barlow Condensed, sans-serif",
                    background: "linear-gradient(135deg,#F97316,#FB923C)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {step.num}
                </span>
              </div>

              <h3
                className="text-[1.5rem] font-black text-white mb-2.5"
                style={{ fontFamily: "Barlow Condensed, sans-serif" }}
              >
                {step.title}
              </h3>
              <p className="text-white/55 text-[0.9rem] leading-[1.65]">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
