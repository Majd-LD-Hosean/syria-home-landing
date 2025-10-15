import { motion } from "framer-motion";
import { slideUpStagger } from "../lib/motion";

type Props = { title: string; desc: string; icon?: React.ReactNode; index: number };

export default function FeatureCard({ title, desc, icon, index }: Props) {
  return (
    <motion.div
      variants={slideUpStagger(index)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="p-5 card"
    >
      <div className="flex items-start gap-3">
        <div className="grid shrink-0 w-9 h-9 rounded-xl bg-primary/10 place-items-center text-primary">
          {icon ?? <span className="text-lg">★</span>}
        </div>
        <div>
          <div className="font-semibold">{title}</div>
          <p className="mt-1 text-sm leading-relaxed p-muted">{desc}</p>
        </div>
      </div>
    </motion.div>
  );
}
