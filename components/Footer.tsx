import Link from "next/link";
import { FOOTER_SERVICES, FOOTER_COMPANY } from "@/lib/data";

const contactInfo = [
  { icon: "📞", main: "(800) 555-1234", sub: "24/7 Emergency Line" },
  { icon: "✉", main: "info@arcticflowhvac.com", sub: null },
  { icon: "📍", main: "1240 Commerce Blvd,", sub: "Austin, TX 78701" },
  { icon: "🕐", main: "Mon–Fri 7am–8pm", sub: "Sat–Sun Emergency Only" },
];

const socials = ["f", "in", "ig", "yt"];

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] border-t border-white/[0.06] pt-[72px] pb-9 px-[5%]">
      <div className="max-w-7xl mx-auto">
        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr_1fr] gap-12 mb-14">
          {/* Brand */}
          <div>
            <h2
              className="text-3xl font-black text-white mb-3"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Arctic<span className="text-[#F97316]">Flow</span> HVAC
            </h2>
            <p className="text-white/50 text-[0.88rem] leading-[1.7] max-w-[280px]">
              Providing reliable, expert heating and cooling services since
              2001. Your comfort is our commitment — 24 hours a day, 365 days a
              year.
            </p>
            {/* Socials */}
            <div className="flex gap-2.5 mt-5">
              {socials.map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/7 border border-white/[0.08] text-white/60 flex items-center justify-center text-sm font-bold hover:bg-[#F97316] hover:text-white transition-all duration-200"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4
              className="text-xs font-bold tracking-[0.06em] uppercase text-white/40 mb-4"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Services
            </h4>
            <ul className="flex flex-col gap-2.5">
              {FOOTER_SERVICES.map((item) => (
                <li key={item}>
                  <Link
                    href="#services"
                    className="text-white/55 text-[0.88rem] hover:text-[#F97316] transition-colors duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4
              className="text-xs font-bold tracking-[0.06em] uppercase text-white/40 mb-4"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Company
            </h4>
            <ul className="flex flex-col gap-2.5">
              {FOOTER_COMPANY.map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-white/55 text-[0.88rem] hover:text-[#F97316] transition-colors duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-xs font-bold tracking-[0.06em] uppercase text-white/40 mb-4"
              style={{ fontFamily: "Barlow Condensed, sans-serif" }}
            >
              Contact
            </h4>
            <div className="flex flex-col gap-3">
              {contactInfo.map((c, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span className="text-[0.9rem] mt-0.5 opacity-50">{c.icon}</span>
                  <span className="text-white/55 text-[0.88rem] leading-[1.5]">
                    {c.main}
                    {c.sub && (
                      <>
                        <br />
                        <small className="text-white/35">{c.sub}</small>
                      </>
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.06] pt-6 flex flex-wrap justify-between items-center gap-3">
          <p className="text-white/30 text-[0.82rem]">
            © 2024 ArcticFlow HVAC. All rights reserved.
          </p>
          <p className="text-white/30 text-[0.82rem]">
            Privacy Policy · Terms of Service · Sitemap
          </p>
        </div>
      </div>
    </footer>
  );
}
