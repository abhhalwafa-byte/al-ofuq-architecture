"use client";

interface FooterProps {
  onOpenInquiry: () => void;
}

export default function Footer({ onOpenInquiry }: FooterProps) {
  return (
    <footer className="border-t border-white/[0.08] bg-[#070b14] py-16">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center border border-[#d4b26c]/45">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="text-[#d4b26c]"
                >
                  <path
                    d="M4 20H20M7 20V8L12 4L17 8V20M12 4V20"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="square"
                  />
                </svg>
              </span>
              <div className="flex flex-col leading-none">
                <span className="text-lg font-semibold text-[#f6f4ef]">أُفق</span>
                <span className="text-[10px] tracking-[0.26em] text-[#d4b26c]/80 uppercase">
                  AL-OFUQ
                </span>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm font-light leading-[1.9] text-[#a8b1c0]">
              مشروع معماري يجسّد رؤية طموحة تمتد من الأرض الفارغة حتى أفق المدينة،
              ليصنع قيمة حقيقية تدوم للأجيال.
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-3">
            <h4 className="mb-4 text-xs font-semibold tracking-[0.14em] text-[#e7d1a1]">
              استكشف
            </h4>
            <ul className="space-y-3 text-sm text-[#a8b1c0]">
              <li>
                <a href="#construction" className="transition-colors hover:text-[#f6f4ef]">
                  رحلة البناء
                </a>
              </li>
              <li>
                <a href="#overview" className="transition-colors hover:text-[#f6f4ef]">
                  عن المشروع
                </a>
              </li>
              <li>
                <a href="#features" className="transition-colors hover:text-[#f6f4ef]">
                  المزايا المعمارية
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition-colors hover:text-[#f6f4ef]">
                  معرض الصور
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h4 className="mb-4 text-xs font-semibold tracking-[0.14em] text-[#e7d1a1]">
              التواصل المباشر
            </h4>
            <ul className="space-y-3 text-sm text-[#a8b1c0]">
              <li dir="ltr" className="text-right">
                +20 2 2418 0900
              </li>
              <li dir="ltr" className="text-right">
                inquiries@al-ofuq.example
              </li>
              <li>صالة العرض الرئيسية — محور الأعمال، القاهرة الجديدة</li>
            </ul>
            <button
              type="button"
              onClick={onOpenInquiry}
              className="mt-5 inline-flex border-b border-[#d4b26c]/70 pb-1 text-sm text-[#e7d1a1] transition-colors hover:border-[#e7d1a1] hover:text-[#f6f4ef] cursor-pointer"
            >
              احجز موعدك الآن
            </button>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-[#768196] sm:flex-row">
          <p>© {new Date().getFullYear()} برج أُفق. جميع الحقوق محفوظة.</p>
          <p>تجربة معمارية تفاعلية متزامنة مع التمرير</p>
        </div>
      </div>
    </footer>
  );
}
