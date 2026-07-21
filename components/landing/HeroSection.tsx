'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Sparkles, Zap } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-24">
      {/* Animated gradient background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 h-[600px] w-[600px] rounded-full bg-violet-600/20 blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[120px] animate-pulse [animation-delay:1s]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-purple-600/15 blur-[100px] animate-pulse [animation-delay:0.5s]" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="max-w-5xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-sm text-violet-300 mb-8"
        >
          <Sparkles size={14} />
          No-Code Token Creation on Nervos CKB
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight tracking-tight mb-6"
        >
          <span className="text-white">Create CKB Tokens</span>
          <br />
          <span className="bg-gradient-to-r from-violet-400 via-purple-300 to-blue-400 bg-clip-text text-transparent">
            Without Writing Code
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg sm:text-xl text-white/50 max-w-2xl mx-auto mb-10"
        >
          Launch UDT tokens on Nervos CKB in minutes using a simple no-code interface. 
          Perfect for founders, communities, and hackathon participants.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link
            href="/dashboard"
            className="group flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 px-8 py-4 text-base font-semibold text-white shadow-2xl shadow-violet-500/30 hover:shadow-violet-500/50 transition-shadow"
          >
            Launch App
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="/dashboard/docs"
            className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-8 py-4 text-base font-semibold text-white/80 hover:bg-white/10 hover:text-white transition-all"
          >
            Documentation
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid grid-cols-3 gap-8 max-w-sm mx-auto"
        >
          {[
            { label: 'Tokens Created', value: '1,200+' },
            { label: 'Deploy Time', value: '< 5 min' },
            { label: 'No Code', value: '100%' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-xs text-white/40 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Floating preview cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-20 relative"
        >
          <div className="relative mx-auto max-w-3xl rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-red-500/60" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
                <div className="h-3 w-3 rounded-full bg-green-500/60" />
              </div>
              <div className="flex-1 h-6 rounded-md bg-white/5 flex items-center px-3">
                <span className="text-xs text-white/30">app.cellmint.xyz/dashboard/create</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { step: '01', label: 'Token Identity', active: true },
                { step: '02', label: 'Token Economics', active: false },
                { step: '03', label: 'Review & Deploy', active: false },
              ].map((item) => (
                <div
                  key={item.step}
                  className={`rounded-xl p-3 border ${
                    item.active
                      ? 'border-violet-500/50 bg-violet-500/10'
                      : 'border-white/5 bg-white/3'
                  }`}
                >
                  <div className={`text-xs font-mono mb-1 ${item.active ? 'text-violet-400' : 'text-white/30'}`}>
                    Step {item.step}
                  </div>
                  <div className={`text-sm font-medium ${item.active ? 'text-white' : 'text-white/30'}`}>
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-2">
              <div className="h-8 rounded-lg bg-white/5 border border-white/5 animate-pulse" />
              <div className="h-8 rounded-lg bg-white/5 border border-white/5 animate-pulse [animation-delay:0.2s]" />
              <div className="h-8 rounded-lg bg-white/5 border border-white/5 animate-pulse [animation-delay:0.4s]" />
            </div>
          </div>
          {/* Gradient fade at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#080612] to-transparent rounded-b-2xl" />
        </motion.div>
      </div>
    </section>
  );
}
