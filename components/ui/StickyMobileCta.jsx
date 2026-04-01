import Link from "next/link";

export default function StickyMobileCta() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#F97316] shadow-[0_-4px_20px_rgba(249,115,22,0.35)]">
      <Link
        href="tel:+18005551234"
        className="flex items-center justify-center gap-2 py-4 px-5 text-white font-black text-[1.1rem] tracking-wide"
        style={{ fontFamily: "Barlow Condensed, sans-serif" }}
      >
        📞 Call Now — Free Same-Day Quote
      </Link>
    </div>
  );
}
