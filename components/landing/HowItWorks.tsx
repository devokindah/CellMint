'use client';

import { motion } from 'framer-motion';
import { Wallet, FileText, Rocket } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Wallet,
    title: 'Connect Your Wallet',
    description: 'Connect your CKB-compatible wallet (JoyID, Neuron, CKBull) to get started. Your wallet is your identity.',
    color: 'violet',
  },
  {
    number: '02',
    icon: FileText,
    title: 'Configure Your Token',
    description: 'Fill out your token\'s name, symbol, supply, decimals and metadata through our step-by-step wizard.',
    color: 'purple',
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Deploy & Manage',
    description: 'Review your token details and deploy with one click. Manage minting, transfers, and airdrops from your dashboard.',
    color: 'blue',
  },
];

const colorMap: Record<string, string> = {
  violet: 'from-violet-600 to-violet-800 shadow-violet-500/30',
  purple: 'from-purple-600 to-purple-800 shadow-purple-500/30',
  blue: 'from-blue-600 to-blue-800 shadow-blue-500/30',
};

const borderMap: Record<string, string> = {
  violet: 'border-violet-500/30',
  purple: 'border-purple-500/30',
  blue: 'border-blue-500/30',
};

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6 relative">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[800px] rounded-full bg-violet-900/10 blur-[120px]" />
      </div>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1 text-sm text-purple-300 mb-4">
            How it Works
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Three steps to{' '}
            <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              launch your token
            </span>
          </h2>
        </motion.div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Connector line */}
          <div className="hidden md:block absolute top-12 left-[calc(33%-24px)] right-[calc(33%-24px)] h-px bg-gradient-to-r from-violet-500/50 via-purple-500/50 to-blue-500/50" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative flex flex-col items-center text-center"
            >
              <div
                className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${colorMap[step.color]} shadow-lg mb-6`}
              >
                <step.icon size={28} className="text-white" />
                <div className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#080612] border border-white/20 text-xs font-mono font-bold text-white/70">
                  {step.number}
                </div>
              </div>
              <div className={`rounded-2xl border ${borderMap[step.color]} bg-white/5 p-6 w-full`}>
                <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
