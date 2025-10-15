// src/sections/FinalCTA.tsx
import { motion } from "framer-motion";
import StoreButtons from "../components/StoreButtons";
import QRDownload from "../components/QRDownload";

const fade = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } };

export default function FinalCTA() {
  return (
    <section id="final-cta" className="relative overflow-hidden text-white isolate">
      {/* خلفية حمراء متدرّجة + زينة خافتة */}
      <div aria-hidden className="absolute inset-0 -z-10">
        {/* التدرّج الأساسي */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#E2292A] to-[#C71F20]" />
        {/* خطوط خافتة تربط بصريًا مع الأقسام السابقة */}
        <svg
          viewBox="0 0 1200 320"
          className="absolute top-0 left-1/2 w-[1400px] -translate-x-1/2 opacity-15"
        >
          <path d="M0 90 C 260 20, 940 160, 1200 80" stroke="white" strokeWidth="2" fill="none" />
          <path d="M0 150 C 330 70, 880 240, 1200 130" stroke="white" strokeWidth="1.4" fill="none" />
        </svg>
        {/* هالة سوداء سفلية تعطي عمق قبل الفوتر */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/35 to-transparent" />
      </div>

      <div className="py-16 container-1100 md:py-24">
        <div className="text-center">
          <motion.h2
            variants={fade}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="text-3xl font-extrabold tracking-tight md:text-4xl"
          >
            جاهز تنضم للسوق؟
          </motion.h2>

          <motion.p
            variants={fade}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="mt-2 text-white/90"
          >
            نزّل التطبيق وبلّش الآن.
          </motion.p>
        </div>

        {/* بطاقة زجاجية: أزرار + QR */}
        <motion.div
          variants={fade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mt-8 max-w-3xl rounded-3xl border border-white/25 bg-white/10 p-5 backdrop-blur-md shadow-[0_18px_60px_rgba(0,0,0,0.25)] sm:p-6"
        >
          <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
            {/* QR في كابسول أبيض خفيف للمقروئية */}
            <div className="rounded-2xl bg-white p-3 shadow-[0_12px_30px_rgba(0,0,0,0.15)]">
              <QRDownload url="https://syr-home.com/app" label="حمّل الآن" />
            </div>

            <div className="flex flex-col items-center gap-3">
              <StoreButtons />
              {/* سطر دعم صغير */}
              <small className="text-white/80">
                حمل خلال ثوانٍ — تجربة خفيفة وسريعة.
              </small>
            </div>
          </div>
        </motion.div>

        {/* شارات اطمئنان قصيرة */}
        <motion.ul
          variants={fade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-2 mt-6"
        >
          {["روابط تنزيل مستقرة", "QR للتحميل المباشر"].map(
            (t) => (
              <li
                key={t}
                className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/90"
              >
                {t}
              </li>
            )
          )}
        </motion.ul>
      </div>
    </section>
  );
}
