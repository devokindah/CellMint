'use client';

import { BookOpen, ExternalLink, Coins, Shield, Zap, Users } from 'lucide-react';

const sections = [
  {
    icon: Coins,
    title: 'What is a UDT?',
    content:
      'UDT (User Defined Token) is a fungible token standard on Nervos CKB. CellMint models xUDT behavior locally: deterministic script args, owner-controlled issuance, holder balances, and transaction receipts shaped like CKB operations.',
  },
  {
    icon: Zap,
    title: 'How does deployment work?',
    content:
      'When you deploy a token through CellMint, the app derives issuer lock data, xUDT args, type hash, a fee receipt, and an issuance balance inside a local ledger. The result behaves like a CKB deployment flow without connecting to a live RPC or explorer.',
  },
  {
    icon: Shield,
    title: 'CKB Security',
    content:
      'CKB uses a UTXO-based model with cell data storage, providing strong security guarantees. Token data is stored directly on-chain in cells, making it tamper-proof. The owner address controls minting authority, and ownership can be transferred securely through standard CKB transactions.',
  },
  {
    icon: Users,
    title: 'Supported Wallets',
    content:
      'This build uses a local wallet adapter. Switching networks changes the expected CKB address prefix and fee profile, and connecting a wallet gives you a deterministic address that can own, mint, transfer, and burn local xUDT balances.',
  },
];

export default function DocsPage() {
  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <BookOpen size={24} className="text-violet-400" />
          <h2 className="text-2xl font-bold text-white">Documentation</h2>
        </div>
        <p className="text-sm text-white/50">
          Learn about the local xUDT simulator, CKB-style receipts, and how CellMint models Nervos behavior without real chain access.
        </p>
      </div>

      <div className="space-y-4">
        {sections.map((section) => (
          <div
            key={section.title}
            className="rounded-2xl border border-white/10 bg-white/5 p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/10">
                <section.icon size={18} className="text-violet-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">{section.title}</h3>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">{section.content}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <h3 className="text-lg font-semibold text-white mb-3">External Resources</h3>
        <div className="space-y-2">
          {[
            { label: 'Nervos CKB Documentation', url: 'https://docs.nervos.org' },
            { label: 'UDT Standard (RFC)', url: 'https://github.com/nervosnetwork/rfcs' },
            { label: 'xUDT RFC', url: 'https://github.com/nervosnetwork/rfcs' },
            { label: 'CCC SDK', url: 'https://github.com/ckb-devrel/ccc' },
          ].map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-violet-400 hover:text-violet-300 transition-colors"
            >
              <ExternalLink size={13} />
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
