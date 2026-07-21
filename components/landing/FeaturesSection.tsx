'use client';

import { motion } from 'framer-motion';
import { Code2, Zap, Shield, Globe, Layers, Repeat } from 'lucide-react';

const features = [
  {
    icon: Code2,
    title: 'No Code Required',
    description: 'Create and deploy UDT tokens through an intuitive wizard — no Solidity, no scripts, no complexity.',
    gradient: 'from-violet-500 to-purple-700',
  },
  {
    icon: Zap,
    title: 'Deploy in Minutes',
    description: 'Go from idea to live token in under 5 minutes. Fill out a form, review, and deploy with one click.',
    gradient: 'from-blue-500 to-indigo-700',
  },
  {
    icon: Shield,
    title: 'CKB Native Security',
    description: 'Built on Nervos CKB\'s battle-tested UTXO model with cell-based ownership guarantees.',
    gradient: 'from-cyan-500 to-blue-700',
  },
  {
    icon: Globe,
    title: 'Multi-Wallet Support',
    description: 'Connects with JoyID, Neuron, CKBull, and other leading CKB-compatible wallets.',
    gradient: 'from-purple-500 to-pink-700',
  },
  {
    icon: Layers,
    title: 'xUDT Compatible',
    description: 'Tokens are issued following the xUDT standard, ensuring compatibility across the CKB ecosystem.',
    gradient: 'from-indigo-500 to-violet-700',
  },
  {
    icon: Repeat,
    title: 'Full Token Lifecycle',
    description: 'Mint, transfer, burn, and airdrop — manage your token\'s entire lifecycle from one dashboard.',
    gradient: 'from-fuchsia-500 to-purple-700',
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1 text-sm text-violet-300 mb-4">
            Features
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Everything you need to
            <br />
            <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              launch your token
            </span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            CellMint handles all the complexity of token creation so you can focus on building your community.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={item}
              className="group relative rounded-2xl border border-white/10 bg-white/5 p-6 hover:border-white/20 hover:bg-white/8 transition-all duration-300"
            >
              <div
                className={`inline-flex items-center justify-center rounded-xl bg-gradient-to-br ${feature.gradient} p-3 mb-4 shadow-lg`}
              >
                <feature.icon size={20} className="text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{feature.description}</p>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
