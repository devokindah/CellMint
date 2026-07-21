'use client';

import { motion } from 'framer-motion';
import { Coins } from 'lucide-react';
import Link from 'next/link';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

const sizes = {
  sm: { icon: 20, text: 'text-lg' },
  md: { icon: 28, text: 'text-xl' },
  lg: { icon: 36, text: 'text-2xl' },
};

export default function Logo({ size = 'md', showText = true }: LogoProps) {
  const s = sizes[size];
  return (
    <Link href="/" className="flex items-center gap-2 group">
      <motion.div
        className="relative flex items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-purple-600 to-blue-600 p-2 shadow-lg shadow-violet-500/30"
        whileHover={{ scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      >
        <Coins size={s.icon} className="text-white" />
        <div className="absolute inset-0 rounded-xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
      </motion.div>
      {showText && (
        <span className={`font-bold ${s.text} bg-gradient-to-r from-violet-400 via-purple-300 to-blue-400 bg-clip-text text-transparent`}>
          CellMint
        </span>
      )}
    </Link>
  );
}
