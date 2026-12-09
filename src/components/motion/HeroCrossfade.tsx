"use client";

// 客户端：英雄区唯一编排，透明度交叉。只动画 opacity。

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";

export function HeroCrossfade({
  src,
  alt,
  priority,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="relative h-full min-h-[280px] overflow-hidden bg-brand-ink"
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className="object-cover object-center"
        sizes="(min-width: 1024px) 50vw, 100vw"
      />
    </motion.div>
  );
}
