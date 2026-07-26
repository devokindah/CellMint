'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'What is a UDT?',
    a: 'UDT stands for User Defined Token. It\'s the CKB equivalent of ERC-20 tokens on Ethereum. UDTs are created and managed using CKB\'s cell model and scripts, allowing anyone to issue custom tokens on the Nervos CKB network.',
  },
  {
    q: 'Do I need a wallet to use CellMint?',
    a: 'This build uses a local wallet adapter instead of a live CKB wallet. Connecting gives you a deterministic CKB-style address for the selected network so you can test deploy, mint, transfer, and burn behavior without touching a real chain.',
  },
  {
    q: 'How much does it cost to deploy a token?',
    a: 'CellMint records a local fee receipt and issuance cell capacity to mimic CKB economics. The numbers are deterministic and network-specific, but they are not charged against a live wallet in this local-only build.',
  },
  {
    q: 'Is CellMint open source?',
    a: 'Yes! CellMint is fully open source. You can inspect the code, contribute improvements, or fork it to build your own token launchpad.',
  },
  {
    q: 'Can I mint more tokens after the initial supply?',
    a: 'Yes, if you retain the owner key, you can mint additional tokens at any time from the token management dashboard. The owner address controls minting permissions.',
  },
  {
    q: 'What is xUDT?',
    a: 'xUDT (extensible UDT) is an enhanced UDT standard that supports more complex behaviors like transfer restrictions, extensions, and richer metadata. CellMint tokens follow the xUDT standard for maximum ecosystem compatibility.',
  },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="border border-white/10 rounded-2xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-6 py-5 text-left hover:bg-white/5 transition-colors"
      >
        <span className="font-medium text-white pr-4">{q}</span>
        <div className={`flex-shrink-0 rounded-full p-1 transition-colors ${open ? 'bg-violet-500/20 text-violet-400' : 'bg-white/5 text-white/50'}`}>
          {open ? <Minus size={16} /> : <Plus size={16} />}
        </div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="px-6 pb-5 text-sm text-white/50 leading-relaxed border-t border-white/5 pt-4">
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQSection() {
  return (
    <section id="faq" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1 text-sm text-violet-300 mb-4">
            FAQ
          </span>
          <h2 className="text-4xl font-bold text-white mb-4">Frequently asked questions</h2>
          <p className="text-white/50">Everything you need to know about CellMint and CKB token creation.</p>
        </motion.div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
