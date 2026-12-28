"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { GALLERY_ITEMS } from "@/lib/projectData";
import { getGsap } from "@/lib/gsapClient";

export default function ProjectGallery() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".gallery-tile", {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".gallery-grid",
            start: "top 80%",
            once: true,
          },
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showNext();
      if (e.key === "ArrowRight") showPrev();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, closeLightbox, showNext, showPrev]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative bg-[#0c1220] py-24 md:py-36"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-l from-transparent via-white/10 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-4">
              <span className="h-[1px] w-10 bg-[#d4b26c]" aria-hidden="true" />
              <span className="text-xs font-medium tracking-[0.14em] text-[#e7d1a1]">
                معرض الصور
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold leading-[1.28] text-[#f6f4ef] sm:text-4xl md:text-5xl">
              لقطات من قلب التجربة المعمارية
            </h2>
          </div>

          <p className="max-w-sm text-sm font-light leading-relaxed text-[#a8b1c0]">
            اختر أي صورة لاستعراضها بالحجم الكامل والتأمل في تفاصيل الضوء والخامات
            ومراحل التشييد.
          </p>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="gallery-grid grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {/* Wide Hero Shot */}
          <button
            type="button"
            onClick={() => setActiveIndex(0)}
            className="gallery-tile group relative overflow-hidden border border-white/[0.08] bg-[#070b14] text-right md:col-span-8 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#d4b26c]"
          >
            <div className="aspect-[16/10] w-full overflow-hidden">
              <img
                src={GALLERY_ITEMS[0].src}
                alt={GALLERY_ITEMS[0].title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070b14]/88 via-[#070b14]/15 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
              <div>
                <span className="text-[11px] font-medium text-[#d4b26c]">
                  {GALLERY_ITEMS[0].category}
                </span>
                <h3 className="mt-1 text-lg font-semibold text-[#f6f4ef] md:text-xl">
                  {GALLERY_ITEMS[0].title}
                </h3>
              </div>
              <span className="flex h-9 w-9 items-center justify-center border border-white/20 bg-[#070b14]/60 text-[#f6f4ef] backdrop-blur-sm transition-colors group-hover:border-[#d4b26c] group-hover:text-[#d4b26c]">
                <Maximize2 className="h-4 w-4" strokeWidth={1.5} />
              </span>
            </div>
          </button>

          {/* Tall Facade Detail */}
          <button
            type="button"
            onClick={() => setActiveIndex(1)}
            className="gallery-tile group relative overflow-hidden border border-white/[0.08] bg-[#070b14] text-right md:col-span-4 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#d4b26c]"
          >
            <div className="aspect-[4/5] h-full w-full overflow-hidden md:aspect-auto">
              <img
                src={GALLERY_ITEMS[1].src}
                alt={GALLERY_ITEMS[1].title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070b14]/88 via-[#070b14]/15 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
              <div>
                <span className="text-[11px] font-medium text-[#d4b26c]">
                  {GALLERY_ITEMS[1].category}
                </span>
                <h3 className="mt-1 text-lg font-semibold text-[#f6f4ef]">
                  {GALLERY_ITEMS[1].title}
                </h3>
              </div>
              <span className="flex h-9 w-9 items-center justify-center border border-white/20 bg-[#070b14]/60 text-[#f6f4ef] backdrop-blur-sm transition-colors group-hover:border-[#d4b26c] group-hover:text-[#d4b26c]">
                <Maximize2 className="h-4 w-4" strokeWidth={1.5} />
              </span>
            </div>
          </button>

          {/* Remaining 4 Balanced Editorial Shots */}
          {GALLERY_ITEMS.slice(2).map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx + 2)}
              className="gallery-tile group relative overflow-hidden border border-white/[0.08] bg-[#070b14] text-right md:col-span-6 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#d4b26c]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070b14]/88 via-[#070b14]/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                <div>
                  <span className="text-[11px] font-medium text-[#d4b26c]">
                    {item.category}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold text-[#f6f4ef]">
                    {item.title}
                  </h3>
                </div>
                <span className="flex h-9 w-9 items-center justify-center border border-white/20 bg-[#070b14]/60 text-[#f6f4ef] backdrop-blur-sm transition-colors group-hover:border-[#d4b26c] group-hover:text-[#d4b26c]">
                  <Maximize2 className="h-4 w-4" strokeWidth={1.5} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#05080f]/95 p-4 backdrop-blur-md md:p-10"
          onClick={closeLightbox}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top controls */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-xs text-[#a8b1c0]">
                <span className="tabular-nums text-[#e7d1a1]">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(GALLERY_ITEMS.length).padStart(2, "0")}
                </span>
                <span className="h-3 w-[1px] bg-white/15" />
                <span>{activeItem.category}</span>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="إغلاق المعرض"
                className="flex h-10 w-10 items-center justify-center border border-white/15 text-[#f6f4ef] transition-colors hover:border-[#d4b26c] hover:text-[#d4b26c] cursor-pointer"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Image frame */}
            <div className="relative flex max-h-[70vh] items-center justify-center overflow-hidden border border-white/10 bg-[#070b14]">
              <img
                src={activeItem.src}
                alt={activeItem.title}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />

              {/* Prev / Next buttons (RTL aware: Right = Prev, Left = Next) */}
              <button
                type="button"
                onClick={showPrev}
                aria-label="الصورة السابقة"
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center border border-white/20 bg-[#070b14]/70 text-[#f6f4ef] backdrop-blur-sm transition-colors hover:border-[#d4b26c] hover:text-[#d4b26c] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="الصورة التالية"
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center border border-white/20 bg-[#070b14]/70 text-[#f6f4ef] backdrop-blur-sm transition-colors hover:border-[#d4b26c] hover:text-[#d4b26c] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Caption */}
            <div className="flex flex-col gap-1">
              <h3 className="text-xl font-semibold text-[#f6f4ef]">
                {activeItem.title}
              </h3>
              <p className="text-sm font-light text-[#a8b1c0]">
                {activeItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
