'use client';

import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const benefits = [
  {
    title: 'Built for Everyone',
    description: 'Whether you\'re a founder launching a community token, a developer testing a new protocol, or a hackathon team — CellMint is designed for you.',
    checks: ['No Solidity or scripting knowledge needed', 'Works with existing CKB wallets', 'Live on both Testnet and Mainnet'],
  },
  {
    title: 'CKB is the Future',
    description: 'Nervos CKB combines Bitcoin-grade security with Turing-complete smart contracts via the CKB-VM, making it the ideal base layer for token issuance.',
    checks: ['UTXO-based ownership model', 'Provable security guarantees', 'Low fees, high throughput'],
  },
];

export default function WhyCellMint() {
  return (
    <section id="why-cellmint" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-sm text-blue-300 mb-4">
            Why CellMint
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            The simplest way to{' '}
            <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              tokenize on CKB
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, x: i === 0 ? -24 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-8"
            >
              <h3 className="text-xl font-bold text-white mb-3">{b.title}</h3>
              <p className="text-white/50 mb-6 leading-relaxed">{b.description}</p>
              <ul className="space-y-3">
                {b.checks.map((check) => (
                  <li key={check} className="flex items-center gap-3 text-sm text-white/70">
                    <CheckCircle2 size={16} className="text-violet-400 flex-shrink-0" />
                    {check}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
