'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const steps = [
  { number: 1, label: 'Identity' },
  { number: 2, label: 'Economics' },
  { number: 3, label: 'Review & Deploy' },
];

interface WizardProgressProps {
  currentStep: number;
}

export default function WizardProgress({ currentStep }: WizardProgressProps) {
  return (
    <div className="flex items-center justify-center gap-0 mb-10">
      {steps.map((step, i) => {
        const done = currentStep > step.number;
        const active = currentStep === step.number;
        return (
          <div key={step.number} className="flex items-center">
            <div className="flex flex-col items-center gap-1.5">
              <motion.div
                animate={{
                  scale: active ? 1.1 : 1,
                  background: done
                    ? 'linear-gradient(135deg, #7c3aed, #2563eb)'
                    : active
                    ? 'linear-gradient(135deg, #7c3aed, #6d28d9)'
                    : 'rgba(255,255,255,0.05)',
                }}
                className={cn(
                  'flex h-9 w-9 items-center justify-center rounded-full border text-sm font-bold transition-all',
                  done
                    ? 'border-violet-500/50 text-white'
                    : active
                    ? 'border-violet-500 text-white shadow-lg shadow-violet-500/30'
                    : 'border-white/20 text-white/40'
                )}
              >
                {done ? <Check size={16} /> : step.number}
              </motion.div>
              <span
                className={cn(
                  'text-xs font-medium whitespace-nowrap',
                  active ? 'text-white' : done ? 'text-violet-400' : 'text-white/30'
                )}
              >
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className="w-16 sm:w-24 h-px mx-3 mb-5">
                <div
                  className={cn(
                    'h-full rounded-full transition-colors duration-300',
                    currentStep > step.number
                      ? 'bg-gradient-to-r from-violet-500 to-blue-500'
                      : 'bg-white/10'
                  )}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
