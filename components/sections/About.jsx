import Image from "next/image";
import Link from "next/link";

const checkItems = [
  "Fully licensed and insured with $2M liability coverage",
  "All major brands: Carrier, Trane, Lennox, Rheem & more",
  "Transparent pricing — no hidden fees, ever",
  "100% satisfaction guarantee on every service",
  "Energy-efficient solutions that lower your utility bills",
];

export default function About() {
  return (
    <section id="about" className="bg-white py-24 px-[5%]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-[72px] items-center">
        {/* Image column */}
        <div className="reveal relative">
          <div className="rounded-[20px] overflow-hidden aspect-[4/3] shadow-[0_24px_64px_rgba(15,23,42,0.15)]">
            <Image
              src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80"
              alt="HVAC Technician at work"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          {/* Floating stat card */}
          <div className="absolute -bottom-5 -right-5 sm:right-[-20px] bg-[#0F172A] text-white rounded-2xl px-6 py-5 shadow-[0_16px_40px_rgba(15,23,42,0.3)]">
            <div
              className="text-[#F97316] text-4xl font-black leading-none"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              23+
            </div>
            <div className="text-white/60 text-xs mt-1 leading-tight">
              Years of
              <br />
              Excellence
            </div>
          </div>
        </div>

        {/* Text column */}
        <div className="reveal delay-200">
          <div className="text-[#F97316] text-xs font-bold tracking-[0.12em] uppercase mb-3">
            About ArcticFlow
          </div>
          <h2
            className="text-[clamp(2.2rem,4vw,3.2rem)] font-black leading-[1.1] text-[#0F172A] mb-4"
            style={{ fontFamily: "Barlow Condensed, sans-serif" }}
          >
            Your Comfort Is Our Craft
          </h2>
          <p className="text-[#475569] text-[1.05rem] leading-relaxed max-w-[520px]">
            Since 2001, ArcticFlow HVAC has been the trusted name for heating
            and cooling solutions across the region. Our NATE-certified
            technicians bring expertise, reliability, and genuine care to every
            job.
          </p>

          {/* Checklist */}
          <ul className="mt-7 flex flex-col gap-3.5">
            {checkItems.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-[#475569] text-[0.95rem]">
                <span className="flex-shrink-0 w-[22px] h-[22px] rounded-md bg-[#DBEAFE] text-[#3B82F6] flex items-center justify-center text-xs mt-0.5 font-bold">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Link
              href="#cta"
              className="inline-flex items-center gap-2 bg-[#F97316] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-[0_4px_20px_rgba(249,115,22,0.4)] hover:bg-[#EA580C] hover:-translate-y-0.5 transition-all duration-200"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Get a Free Quote →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
