// src/sections/Tech.tsx
import { motion, useReducedMotion } from "framer-motion";
import type { Variants, Transition } from "framer-motion";
import Section from "../components/Section";

const easeOutSoft: Transition["ease"] = [0.16, 1, 0.3, 1];

function useFx() {
  const reduce = useReducedMotion();

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: easeOutSoft },
    },
  };

  const rise: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 24, scale: reduce ? 1 : 0.98 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.65, ease: easeOutSoft },
    },
  };

  const list: Variants = {
    hidden: {},
    show: { transition: reduce ? {} : { staggerChildren: 0.08, delayChildren: 0.12 } },
  };

  return { fadeUp, rise, list };
}

export default function Tech() {
  const { fadeUp, rise, list } = useFx();

  // المحتوى الجديد (بطاقات قيمة للمستخدم)
  const FEATURES: Array<{ icon: string; title: string; desc: string }> = [
    {
      icon: "⚙️",
      title: "بنية ذكية ومتكيّفة",
      desc: "بيشتغل بخفّة حتى على الأجهزة المتوسطة، مع تجربة سلسة وسريعة.",
    },
    {
      icon: "📍",
      title: "واجهة عربية 100%",
      desc: "تصميم بيتكلم لغتك وبيفهم طريقة استخدامك — مو نسخة أجنبية مترجمة.",
    },
    {
      icon: "🔒",
      title: "خصوصية المستخدم",
      desc: "بياناتك وإعلاناتك بأمان تام، بدون وسطاء أو تعقيد.",
    },
    {
      icon: "🧠",
      title: "ذكاء بالتوصيات",
      desc: "بتوصّلك إعلانات قريبة من اهتمامك أو محافظتك — ببساطة ووضوح.",
    },
    {
      icon: "📱",
      title: "خفيف وسهل التحديث",
      desc: "تحديثات خفيفة وسريعة بدون استهلاك إنترنت عالي.",
    },
  ];

  return (
    <Section id="tech" className="relative overflow-hidden bg-white isolate">
      {/* خلفية موحّدة بلمسة براند دافئة */}
      <div aria-hidden className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute left-1/2 top-10 h-[520px] w-[900px] -translate-x-1/2 rounded-[999px] bg-red-200/18 blur-[150px]" />
        <svg
          viewBox="0 0 1200 280"
          className="absolute bottom-0 left-1/2 w-[1200px] -translate-x-1/2 opacity-[0.07]"
        >
          <defs>
            <linearGradient id="gTech" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#E2292A" />
              <stop offset="100%" stopColor="#111111" />
            </linearGradient>
          </defs>
          <path d="M0 200 C 320 80, 880 320, 1200 180" stroke="url(#gTech)" strokeWidth="2" fill="none" />
          <path d="M0 140 C 420 50, 760 260, 1200 120" stroke="url(#gTech)" strokeWidth="1.5" fill="none" />
        </svg>
        <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent" />
      </div>

      <div className="relative max-w-6xl px-6 py-16 mx-auto md:py-24">
        {/* العنوان + وصف مختصر */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
          className="text-center"
        >
          <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl text-neutral-900">
            مبني بفكر تقني سوري… <br className="hidden sm:block" />
            وجاهز يكبر مع السوق.
          </h2>
          <p className="max-w-2xl mx-auto mt-4 leading-relaxed text-neutral-600">
            تجربة استخدام واقعية وسريعة، بتفهم الناس والسوق. التقنية بتخدم الهدف: بساطة، سرعة، وأمان.
          </p>
        </motion.div>

        {/* البطاقات فقط — الصفحة كلها قيم للمستخدم */}
        <motion.ul
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 gap-4 mt-12 sm:grid-cols-2 lg:grid-cols-3"
        >
          {FEATURES.map((f) => (
            <motion.li
              key={f.title}
              variants={rise}
              className="group rounded-[22px] border border-neutral-200 bg-white/80 p-6 backdrop-blur-sm shadow-[0_8px_28px_rgba(0,0,0,0.05)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(0,0,0,0.08)]"
            >
              <div className="flex items-start gap-3">
                <div
                  aria-hidden
                  className="grid size-10 flex-none place-items-center rounded-2xl bg-red-50 text-base shadow-[0_6px_20px_rgba(226,41,42,0.18)] ring-1 ring-red-100"
                >
                  <span>{f.icon}</span>
                </div>
                <div className="flex-1 text-right">
                  <h3 className="text-[15px] font-semibold text-neutral-900">{f.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-neutral-600">{f.desc}</p>
                </div>
              </div>
            </motion.li>
          ))}
        </motion.ul>

        {/* شارة ختامية بسيطة تربط الهوية */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-10 text-center"
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 text-sm font-medium border rounded-full shadow-sm border-white/70 bg-white/70 text-neutral-700">
            <span className="inline-block size-2 rounded-full bg-red-500 shadow-[0_0_0_4px_rgba(226,41,42,0.15)]" />
            مصمم ليخدم الناس… ويبقى خفيف وسريع.
          </span>
        </motion.div>
      </div>
    </Section>
  );
}
