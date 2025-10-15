// src/sections/Hero.tsx
import { motion } from "framer-motion";
import QRDownload from "../components/QRDownload";
import FeatureChips from "../components/FeatureChips";
import PhoneMock from "../components/PhoneMock";

const fade = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } };

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-white">
      {/* خلفية موحّدة مع باقي الصفحات */}
      <div aria-hidden className="absolute inset-0 pointer-events-none -z-10">
        {/* هالة خفيفة جداً من الأعلى (نفس الإحساس بباقي الأقسام) */}
        <div className="absolute left-1/2 top-[-20px] h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-red-200/20 blur-[120px]" />
        {/* تلاشي سفلي لدمج الـHero مع القسم التالي */}
        <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent" />
      </div>

      <div className="relative container-1100 vspace-hero">
        {/* خط فاصل خافت (اختياري) */}
        <div className="absolute inset-y-0 hidden w-px lg:block left-1/2 bg-gradient-to-b from-transparent via-gray-200/40 to-transparent" />

        <div className="relative hero-grid">
          {/* العمود النصّي */}
          <div>
            {/* بادج الإصدار */}
            <motion.span
              variants={fade}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.5 }}
              className="inline-block px-3 py-1 mb-2 text-sm font-semibold tracking-tight rounded-full bg-primary/15 text-primary"
            >
              الإصدار الأول متاح الآن
            </motion.span>

            {/* العنوان الرئيسي */}
            <motion.h1
              variants={fade}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.6 }}
              className="mt-1 tracking-tight h1 h1-fluid balance"
            >
              بيع واشتري مباشرة... بدون وسيط ولا لفّ.
            </motion.h1>

            {/* الوصف القصير */}
            <motion.p
              variants={fade}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.6, delay: 0.08 }}
              className="lead mt-3 max-w-[52ch]"
            >
              منصة سورية للبيع والشراء — سريعة، بسيطة، ومبنية عالراحة، مو عالتعقيد.
            </motion.p>

            {/* المميزات */}
            <FeatureChips />

            {/* CTA: أزرار التحميل + QR */}
            <motion.div
              variants={fade}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.6, delay: 0.16 }}
              className="flex flex-wrap items-center gap-4 mt-16 md:mt-20"
            >
              {/* أزرار المتاجر */}
              <div className="flex flex-wrap items-center gap-3">
                {/* iOS Button */}
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-black rounded-lg transition-transform hover:scale-[1.03]"
                >
                  <img
                    src="/images/apple-icon.png"
                    alt="iOS"
                    className="w-4 h-4"
                  />
                  تحميل iOS
                </a>

                {/* Android Button */}
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#E2292A] rounded-lg transition-transform hover:scale-[1.03]"
                >
                  <img
                    src="/images/android-icon.png"
                    alt="Android"
                    className="w-4 h-4"
                  />
                  تحميل Android
                </a>
              </div>

              {/* QR Code */}
              <QRDownload url="https://syr-home.com/app" />
            </motion.div>

            {/* ملاحظة صغيرة */}
            <motion.small
              variants={fade}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.5, delay: 0.22 }}
              className="block mt-2 text-xs text-gray-500"
            >
              نزّل التطبيق خلال ثوانٍ — تجربة خفيفة وسريعة.
            </motion.small>
          </div>

          {/* العمود المرئي – موكاب الهاتف */}
          <motion.div
            variants={fade}
            initial="hidden"
            animate="show"
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center lg:justify-end"
          >
            <motion.div
              animate={{ y: [0, -10, 0], rotate: [1, -1, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              {/* توهج خفيف حول الهاتف */}
              <div className="absolute -inset-6 -z-10 blur-2xl opacity-25 bg-primary/25 rounded-[48px]" />
              <PhoneMock
                src="/images/app-screen1.jpg"
                contain
                className="lg:translate-x-2 scale-[1.05]"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
