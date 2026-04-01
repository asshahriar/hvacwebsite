import Image from "next/image";
import { GALLERY_IMAGES } from "@/lib/data";

export default function Gallery() {
  return (
    <section id="gallery" className="bg-[#EFF4FA] py-24 px-[5%]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="reveal mb-12">
          <div className="text-[#F97316] text-xs font-bold tracking-[0.12em] uppercase mb-3">
            Our Work
          </div>
          <h2
            className="text-[clamp(2.2rem,4vw,3.2rem)] font-black leading-[1.1] text-[#0F172A]"
            style={{ fontFamily: "Barlow Condensed, sans-serif" }}
          >
            Quality You Can See
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GALLERY_IMAGES.map((img, i) => (
            <div
              key={i}
              className={`reveal reveal-delay-${(i % 3) + 1} relative rounded-[14px] overflow-hidden aspect-[4/3] shadow-[0_4px_16px_rgba(15,23,42,0.08)] group cursor-pointer`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 ease-[cubic-bezier(.22,.68,0,1.2)] group-hover:scale-[1.06]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
