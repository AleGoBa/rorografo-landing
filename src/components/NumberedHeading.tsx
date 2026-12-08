import { motion } from 'motion/react';

interface NumberedHeadingProps {
  number: number;
  title: string;
}

export function NumberedHeading({ number, title }: NumberedHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="flex items-center gap-4"
    >
      <motion.span
        aria-hidden="true"
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#000000] text-[18px] leading-none text-[#ffffff] tabular-nums"
      >
        {number}
      </motion.span>
      <h2 className="text-[24px] leading-[1.15] text-[#1a1a1a] md:text-[40px] md:leading-[1.1] [text-wrap:balance]">
        {title}
      </h2>
    </motion.div>
  );
}
