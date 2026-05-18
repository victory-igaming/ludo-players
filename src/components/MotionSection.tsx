'use client';

import { motion } from 'framer-motion';

export default function MotionSection({
  id,
  children,
  className = '',
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
      className={`px-4 py-20 sm:px-8 lg:px-12 ${className}`}
    >
      {children}
    </motion.section>
  );
}