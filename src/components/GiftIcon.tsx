import { motion } from "framer-motion";

export default function GiftIcon() {
  return (
    <div className="w-20 h-20 mx-auto">
      <svg viewBox="0 0 64 64" className="w-full h-full">
        {/* الصندوق */}
        <motion.rect x="10" y="24" width="44" height="30" rx="4" fill="#E2292A"
          initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5 }} />
        {/* الغطاء */}
        <motion.rect x="8" y="18" width="48" height="10" rx="3" fill="#1A1A1A"
          initial={{ y: 0 }} whileInView={{ y: -4 }}
          viewport={{ once: true }} transition={{ duration: 0.6, repeat: 0 }} />
        {/* شريط */}
        <rect x="30" y="18" width="4" height="36" fill="#fff" />
      </svg>
    </div>
  );
}
