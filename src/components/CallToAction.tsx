"use client";

import { ArrowUpLeft } from "lucide-react";
import { withBasePath } from "@/lib/paths";

interface CallToActionProps {
  onOpenInquiry: () => void;
}

export default function CallToAction({ onOpenInquiry }: CallToActionProps) {
  return (
    <section
      id="contact"
      className="relative flex min-h-[70svh] items-center overflow-hidden bg-[#070b14] py-28 md:py-36"
    >
      {/* Full-bleed atmospheric backdrop */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={withBasePath("/images/sky-terrace.jpg")}
          alt="الشرفة البانورامية في برج أُفق وقت الغروب"
          loading="lazy"
          className="h-full w-full object-cover object-center brightness-[0.42] contrast-[1.05]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/65 to-[#070b14]/80"
          aria-hidden="true"
        />
      </div>

      {/* Top hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-l from-transparent via-[#d4b26c]/40 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center md:px-10">
        <div className="mb-6 flex items-center gap-4">
          <span className="h-[1px] w-10 bg-[#d4b26c]/70" aria-hidden="true" />
          <span className="text-xs font-medium tracking-[0.14em] text-[#e7d1a1]">
            تواصل خاص
          </span>
          <span className="h-[1px] w-10 bg-[#d4b26c]/70" aria-hidden="true" />
        </div>

        <h2 className="font-display text-4xl font-bold leading-[1.24] text-[#f6f4ef] sm:text-5xl md:text-6xl">
          ابدأ رحلتك نحو المستقبل.
        </h2>

        <p className="mt-6 max-w-xl text-base font-light leading-[1.9] text-[#d6dbe4] md:text-lg">
          احجز جلسة استشارية خاصة مع فريقنا للاطلاع على المخططات المعمارية، الخيارات
          المتاحة، وتفاصيل التسليم.
        </p>

        <div className="mt-10">
          <button
            type="button"
            id="cta-contact-btn"
            onClick={onOpenInquiry}
            className="group inline-flex items-center gap-4 border border-[#d4b26c] bg-[#d4b26c] px-9 py-4 text-base font-semibold text-[#070b14] transition-all duration-300 hover:bg-[#e7d1a1] hover:border-[#e7d1a1] cursor-pointer"
          >
            <span>تواصل معنا</span>
            <ArrowUpLeft
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-0.5"
              strokeWidth={1.8}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
