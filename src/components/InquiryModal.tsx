"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, X } from "lucide-react";

interface InquiryModalProps {
  open: boolean;
  onClose: () => void;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  interest: "وحدات سكنية فاخرة",
  message: "",
};

export default function InquiryModal({ open, onClose }: InquiryModalProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const handleClose = () => {
    setError("");
    if (submitted) {
      setSubmitted(false);
      setForm(INITIAL_FORM);
    }
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError("يرجى إدخال الاسم الكامل.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("يرجى إدخال بريد إلكتروني صحيح.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-title"
      className="fixed inset-0 z-[110] flex items-center justify-center bg-[#05080f]/88 p-4 backdrop-blur-md"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-xl border border-[#d4b26c]/25 bg-[#0c1220] p-7 shadow-2xl md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="إغلاق نافذة التواصل"
          className="absolute left-5 top-5 flex h-9 w-9 items-center justify-center border border-white/15 text-[#a8b1c0] transition-colors hover:border-[#d4b26c] hover:text-[#d4b26c] cursor-pointer"
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>

        {submitted ? (
          <div className="flex flex-col items-center py-8 text-center">
            <span className="flex h-16 w-16 items-center justify-center border border-[#d4b26c]/50 bg-[#070b14] text-[#d4b26c]">
              <CheckCircle2 className="h-7 w-7" strokeWidth={1.4} />
            </span>
            <h3
              id="inquiry-title"
              className="mt-6 font-display text-3xl font-bold text-[#f6f4ef]"
            >
              تم استلام طلبك بنجاح
            </h3>
            <p className="mt-3 max-w-sm text-sm font-light leading-relaxed text-[#a8b1c0]">
              شكرًا لتواصلك مع فريق أُفق، {form.name}. سيتواصل معك مستشارنا العقاري
              خلال ساعات العمل لترتيب جلستك الخاصة.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-8 border border-[#d4b26c] bg-[#d4b26c] px-8 py-3 text-sm font-semibold text-[#070b14] transition-colors hover:bg-[#e7d1a1] cursor-pointer"
            >
              العودة إلى الموقع
            </button>
          </div>
        ) : (
          <>
            <div className="mb-7">
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#d4b26c]" aria-hidden="true" />
                <span className="text-xs font-medium text-[#e7d1a1]">
                  استشارة خاصة
                </span>
              </div>
              <h3
                id="inquiry-title"
                className="font-display text-3xl font-bold text-[#f6f4ef]"
              >
                تواصل معنا
              </h3>
              <p className="mt-2 text-sm font-light text-[#a8b1c0]">
                اترك بياناتك وسيتواصل معك أحد مستشارينا المعماريين.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="mb-1.5 block text-xs text-[#d6dbe4]"
                >
                  الاسم الكامل
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="مثال: كريم المنصوري"
                  className="w-full border border-white/15 bg-[#070b14] px-4 py-3 text-sm text-[#f6f4ef] placeholder:text-[#5c667a] focus:border-[#d4b26c] focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="mb-1.5 block text-xs text-[#d6dbe4]"
                  >
                    البريد الإلكتروني
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@example.com"
                    dir="ltr"
                    className="w-full border border-white/15 bg-[#070b14] px-4 py-3 text-left text-sm text-[#f6f4ef] placeholder:text-[#5c667a] focus:border-[#d4b26c] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="mb-1.5 block text-xs text-[#d6dbe4]"
                  >
                    رقم الهاتف (اختياري)
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+20 100 000 0000"
                    dir="ltr"
                    className="w-full border border-white/15 bg-[#070b14] px-4 py-3 text-left text-sm text-[#f6f4ef] placeholder:text-[#5c667a] focus:border-[#d4b26c] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-interest"
                  className="mb-1.5 block text-xs text-[#d6dbe4]"
                >
                  مجال الاهتمام
                </label>
                <select
                  id="inquiry-interest"
                  value={form.interest}
                  onChange={(e) => setForm({ ...form, interest: e.target.value })}
                  className="w-full border border-white/15 bg-[#070b14] px-4 py-3 text-sm text-[#f6f4ef] focus:border-[#d4b26c] focus:outline-none"
                >
                  <option value="وحدات سكنية فاخرة">وحدات سكنية فاخرة</option>
                  <option value="مساحات مكتبية تنفيذية">مساحات مكتبية تنفيذية</option>
                  <option value="فرص استثمارية">فرص استثمارية</option>
                  <option value="طلب الكتيّب المعماري">طلب الكتيّب المعماري</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="inquiry-message"
                  className="mb-1.5 block text-xs text-[#d6dbe4]"
                >
                  رسالتك
                </label>
                <textarea
                  id="inquiry-message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="أخبرنا كيف يمكننا مساعدتك..."
                  className="w-full resize-none border border-white/15 bg-[#070b14] px-4 py-3 text-sm text-[#f6f4ef] placeholder:text-[#5c667a] focus:border-[#d4b26c] focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs text-[#f0a875]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                id="inquiry-submit-btn"
                className="mt-2 w-full border border-[#d4b26c] bg-[#d4b26c] py-3.5 text-sm font-semibold text-[#070b14] transition-colors hover:bg-[#e7d1a1] cursor-pointer"
              >
                إرسال الطلب
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
