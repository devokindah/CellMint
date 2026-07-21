'use client';

import Link from 'next/link';
import Logo from '@/components/shared/Logo';
import { Globe, ExternalLink, MessageCircle } from 'lucide-react';

const links = {
  Product: [
    { label: 'Launch App', href: '/dashboard' },
    { label: 'Create Token', href: '/dashboard/create' },
    { label: 'My Tokens', href: '/dashboard/tokens' },
    { label: 'Documentation', href: '/dashboard/docs' },
  ],
  Resources: [
    { label: 'What is UDT?', href: '/dashboard/docs#udt' },
    { label: 'CKB Network', href: 'https://nervos.org', external: true },
    { label: 'CKB Explorer', href: 'https://explorer.nervos.org', external: true },
    { label: 'xUDT Standard', href: 'https://github.com/nervosnetwork/rfcs', external: true },
  ],
  Company: [
    { label: 'About', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Changelog', href: '#' },
    { label: 'Contact', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080612] px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div>
            <Logo />
            <p className="text-sm text-white/40 mt-4 leading-relaxed">
              The no-code platform for launching UDT tokens on Nervos CKB.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-white/50 hover:bg-white/10 hover:text-white transition-colors"
              >
                <ExternalLink size={16} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-white/50 hover:bg-white/10 hover:text-white transition-colors"
              >
                <Globe size={16} />
              </a>
              <a
                href="https://discord.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-white/50 hover:bg-white/10 hover:text-white transition-colors"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-white/80 mb-4">{category}</h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.label}>
                    {'external' in item && item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-white/40 hover:text-white/80 transition-colors"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="text-sm text-white/40 hover:text-white/80 transition-colors"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/30">
            © 2026 CellMint. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-white/30 hover:text-white/60 transition-colors">Privacy</a>
            <a href="#" className="text-sm text-white/30 hover:text-white/60 transition-colors">Terms</a>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/10 px-2.5 py-1 text-xs text-violet-400">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-pulse" />
              Nervos CKB Testnet
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
