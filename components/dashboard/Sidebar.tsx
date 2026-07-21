'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  PlusCircle,
  Coins,
  BookOpen,
  Settings,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import Logo from '@/components/shared/Logo';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', exact: true },
  { href: '/dashboard/create', icon: PlusCircle, label: 'Create Token' },
  { href: '/dashboard/tokens', icon: Coins, label: 'My Tokens' },
  { href: '/dashboard/docs', icon: BookOpen, label: 'Documentation' },
  { href: '/dashboard/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const isActive = (item: typeof navItems[0]) => {
    if (item.exact) return pathname === item.href;
    return pathname.startsWith(item.href);
  };

  return (
    <motion.aside
      animate={{ width: collapsed ? 68 : 240 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className="relative flex flex-col h-screen border-r border-white/10 bg-[#0d0b18] shrink-0 overflow-hidden"
    >
      {/* Logo */}
      <div className={cn('flex items-center px-4 py-5 border-b border-white/10', collapsed && 'justify-center')}>
        {collapsed ? <Logo showText={false} size="sm" /> : <Logo size="sm" />}
      </div>

      {/* Nav Items */}
      <nav className="flex flex-col gap-1 p-3 flex-1">
        {navItems.map((item) => {
          const active = isActive(item);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
                active
                  ? 'bg-gradient-to-r from-violet-600/20 to-blue-600/10 text-white border border-violet-500/20'
                  : 'text-white/50 hover:bg-white/5 hover:text-white/90',
                collapsed && 'justify-center px-2'
              )}
            >
              {active && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-0.5 rounded-full bg-gradient-to-b from-violet-500 to-blue-500" />
              )}
              <item.icon size={18} className={cn('flex-shrink-0', active ? 'text-violet-400' : '')} />
              {!collapsed && <span>{item.label}</span>}
              {/* Tooltip for collapsed */}
              {collapsed && (
                <div className="pointer-events-none absolute left-full ml-3 z-50 hidden group-hover:block">
                  <div className="rounded-lg bg-[#1a1730] border border-white/10 px-3 py-1.5 text-sm text-white shadow-xl whitespace-nowrap">
                    {item.label}
                  </div>
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Explorer Link */}
      {!collapsed && (
        <div className="px-3 pb-3">
          <a
            href="https://testnet.explorer.nervos.org"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/30 hover:bg-white/5 hover:text-white/60 transition-colors"
          >
            <ExternalLink size={16} />
            CKB Explorer
          </a>
        </div>
      )}

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-[#0d0b18] text-white/50 hover:text-white transition-colors shadow-md"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </motion.aside>
  );
}
