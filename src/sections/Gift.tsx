import { motion } from "framer-motion";
import Section from "../components/Section";
import { fadeUp } from "../lib/motion";
import GiftIcon from "../components/GiftIcon";

export default function Gift() {
  return (
    <Section id="gift">
      <GiftIcon />
      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className="h2 text-center mt-4"
      >
        في ناس بتبيع... وناس بتحب تعطي.
      </motion.h2>

      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-center mt-3"
      >
        ميزة الهدايا... فكرة بسيطة، بتصنع فرق.
      </motion.p>

      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.18 }}
        className="p-muted text-center mt-2"
      >
        ممكن إعلانك يفرّح حدا، مو بس يبيع.
      </motion.p>
    </Section>
  );
}
