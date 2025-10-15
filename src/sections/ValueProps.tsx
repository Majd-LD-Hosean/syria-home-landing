// src/sections/ValueProps.tsx
import { motion } from "framer-motion";
import type { Variants, Transition } from "framer-motion";
import Section from "../components/Section";

const easeOutSoft: Transition["ease"] = [0.16, 1, 0.3, 1];

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: easeOutSoft,
    },
  },
};

export default function ValueProps() {
  const items = [
    {
      icon: "🏠",
      title: "من البيت للموبايل... كله موجود.",
      desc: "فئات واضحة تغطي كل شي بتحتاجه.",
    },
    {
      icon: "🧭",
      title: "مبني عالراحة، مو عالتعقيد.",
      desc: "واجهة مفهومة، تصميم هادئ، وكل شي بمكانه الصح.",
    },
    {
      icon: "🎁",
      title: "ميزة الهدايا... فكرة بسيطة، بتصنع فرق.",
      desc: "ممكن إعلانك يفرّح حدا، مو بس يبيع.",
    },
  ];

  return (
    <Section
      id="why-syria-home"
      className="relative pt-10 overflow-hidden bg-white isolate md:pt-14 section-seamless"
    >
      {/* العنوان */}
      <motion.h2
        variants={item}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
        className="text-4xl font-extrabold tracking-tight text-center md:text-5xl text-neutral-900"
      >
        ليش Syria Home؟
      </motion.h2>

      {/* الشبكة */}
      <motion.ul
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="grid grid-cols-1 gap-6 mt-8 md:mt-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {items.map((f, i) => (
          <motion.li
            key={i}
            variants={item}
            className="group rounded-3xl bg-white/80 backdrop-blur-sm border border-neutral-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
          >
            <div className="flex flex-col items-start h-full p-6 text-right">
              <div
                className="flex items-center justify-center mb-4 text-xl rounded-full size-12 bg-gradient-to-br from-red-100 to-white"
                aria-hidden
              >
                {f.icon}
              </div>
              <h3 className="text-lg font-semibold text-neutral-900">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-500">{f.desc}</p>
            </div>
          </motion.li>
        ))}
      </motion.ul>

      {/* تلاشي سفلي لطيف */}
    </Section>
  );
}
