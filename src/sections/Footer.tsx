// src/sections/Footer.tsx
export default function Footer() {
  const logo = "/images/app-screen1.jpg";

  return (
    <footer className="relative bg-[#0B0B0B] text-white">
      {/* Red gradient divider above footer */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#E2292A] via-[#ff4040] to-[#E2292A]" />

      <div className="container px-6 py-12 mx-auto md:py-16">
        <div className="flex flex-col items-center justify-between gap-10 md:flex-row md:items-start">
          {/* --- Brand Section --- */}
          <div className="flex flex-col items-center gap-3 text-center md:text-right md:items-start">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-[0_4px_20px_rgba(255,255,255,0.15)] overflow-hidden">
                <img
                  src={logo}
                  alt="Syria Home Logo"
                  className="object-contain w-full h-full"
                />
              </div>
              <h3 className="text-lg font-bold tracking-tight">Syria Home</h3>
            </div>
            <p className="text-sm text-white/70 max-w-[250px] leading-relaxed">
              السوق السوري الجديد — بيع، شراء، وتواصل بكل بساطة.
            </p>
          </div>

          {/* --- Links --- */}
          <div className="flex flex-col items-center gap-2 text-sm text-white/80 md:items-end">
            <h4 className="mb-2 font-semibold text-white">روابط</h4>
            <a href="#" className="transition-colors hover:text-white">
              سياسة الخصوصية
            </a>
            <a href="#" className="transition-colors hover:text-white">
              الأسئلة الشائعة
            </a>
            <a href="#" className="transition-colors hover:text-white">
              التطبيق
            </a>
          </div>

          {/* --- App Download Section --- */}
          <div className="flex flex-col items-center gap-3 md:items-end">
            <h4 className="mb-2 font-semibold text-white">التطبيق</h4>

            <div className="flex flex-col gap-3 sm:flex-row">
              {/* Android Button */}
              <a
                href="#"
                className="relative inline-flex items-center justify-center gap-2 bg-[#111] border border-white/10 rounded-lg px-4 py-2 text-sm font-medium hover:bg-[#222] transition-colors"
              >
                <span className="absolute w-2 h-2 bg-green-500 rounded-full left-2 top-2 animate-pulse"></span>
                <img
                  src="/images/android-icon.png"
                  alt="Android"
                  className="w-5 h-5"
                />
                <span>تحميل Android</span>
              </a>

              {/* iOS Button */}
              <a
                href="#"
                className="relative inline-flex items-center justify-center gap-2 bg-[#111] border border-white/10 rounded-lg px-4 py-2 text-sm font-medium hover:bg-[#222] transition-colors"
              >
                <span className="absolute w-2 h-2 bg-green-500 rounded-full left-2 top-2 animate-pulse"></span>
                <img
                  src="/images/apple-icon.png"
                  alt="iOS"
                  className="w-5 h-5"
                />
                <span>تحميل iOS</span>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-10 border-t border-white/10" />

        {/* Copyright */}
        <div className="mt-4 text-xs text-center text-white/60 md:text-right">
          © {new Date().getFullYear()} Syria Home. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
}
