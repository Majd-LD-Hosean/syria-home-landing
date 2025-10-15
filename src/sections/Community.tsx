import { motion, useReducedMotion } from "framer-motion";
import type { Variants, Transition } from "framer-motion";
import Section from "../components/Section";

const easeOutSoft: Transition["ease"] = [0.16, 1, 0.3, 1];

function useMotionVariants() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: {
      transition: reduce
        ? {}
        : { staggerChildren: 0.08, delayChildren: 0.12 },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 14, scale: reduce ? 1 : 0.985 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.45, ease: easeOutSoft },
    },
  };

  return { container, item };
}

const BOXES = [
  "بائع",
  "مشتري",
  "إعلان",
  "محادثة",
  "إشعار",
  "تقييم",
  "مفضلة",
  "متابعة",
] as const;

export default function Community() {
  const { container, item } = useMotionVariants();

  return (
    <Section
      id="community"
      className="relative pb-24 overflow-hidden isolate bg-neutral-50/60 pt-14 md:pt-16"
    >
      {/* خلفية ديناميكية فيها لمسة حمراء */}
      <div aria-hidden className="absolute inset-0 pointer-events-none -z-10">
        {/* توهج أحمر خلفي كبير */}
        <div className="absolute left-1/2 top-[120px] h-[460px] w-[900px] -translate-x-1/2 rounded-full bg-red-300/20 blur-[160px]" />
        {/* تدرجات دمج علوي وسفلي */}
        <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-white/90 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white/90 to-transparent" />
        {/* خطوط زخرفية خافتة */}
        <svg
          viewBox="0 0 900 200"
          className="absolute bottom-0 left-1/2 w-[900px] -translate-x-1/2 opacity-[0.08]"
        >
          <path
            d="M0 150 C200 80, 600 220, 900 150"
            stroke="#E2292A"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M0 100 C250 40, 550 260, 900 110"
            stroke="#E2292A"
            strokeWidth="1.4"
            fill="none"
          />
        </svg>
      </div>

      <div className="max-w-6xl px-4 mx-auto sm:px-6">
        {/* العنوان */}
        <motion.h2
          variants={item}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="text-3xl font-extrabold tracking-tight text-center md:text-4xl text-neutral-900"
        >
          مو بس متجر... هو  مجتمع.
        </motion.h2>

        <motion.p
          variants={item}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="mt-3 text-center text-neutral-600"
        >
          تواصل مباشر. تقدر تشوف مين اهتم بإعلانك وتكون جزء من سوق عايش بالحركة فعلاً.
        </motion.p>

        {/* صناديق المزايا */}
        <div className="mx-auto mt-10 max-w-4xl rounded-[28px] border border-white/60 bg-white/70 backdrop-blur-sm shadow-[0_10px_40px_rgba(0,0,0,0.06)] p-5 sm:p-6">
          <motion.ul
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="grid grid-cols-2 gap-4 sm:grid-cols-4"
          >
            {BOXES.map((label) => (
              <motion.li key={label} variants={item}>
                <div
                  role="presentation"
                  className="rounded-2xl border border-neutral-300/70 bg-white/90 px-7 py-3.5 text-center text-[15px] font-medium shadow-[0_8px_28px_rgba(0,0,0,0.05)] ring-1 ring-white/50 transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(226,41,42,0.08)] hover:text-red-600"
                >
                  {label}
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </Section>
  );
}
