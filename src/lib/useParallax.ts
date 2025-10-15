import { useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";

export function useParallax<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"], // يبدأ قبل ما يظهر القسم وينتهي بعده
  });

  // حركات لطيفة مرتبطة بالتمرير
  const phoneY: MotionValue<number> = useTransform(scrollYProgress, [0, 1], [20, -20]);
  const bgY: MotionValue<number> = useTransform(scrollYProgress, [0, 1], [-10, 10]);
  const phoneRotate = useTransform(scrollYProgress, [0, 1], [1, -1]); // درجتان تقريبًا

  return { ref, phoneY, bgY, phoneRotate };
}
