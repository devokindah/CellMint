'use client';

import { motion } from 'framer-motion';

const deploySteps = [
  'Connecting to CKB network...',
  'Building transaction...',
  'Signing transaction...',
  'Broadcasting to network...',
  'Confirming on-chain...',
];

interface DeployAnimationProps {
  currentStep: number;
}

export default function DeployAnimation({ currentStep }: DeployAnimationProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 space-y-8">
      {/* Animated orb */}
      <div className="relative">
        <motion.div
          className="h-24 w-24 rounded-full bg-gradient-to-br from-violet-600 via-purple-600 to-blue-600"
          animate={{
            scale: [1, 1.15, 1],
            boxShadow: [
              '0 0 0 0px rgba(139,92,246,0.4)',
              '0 0 0 20px rgba(139,92,246,0)',
            ],
          }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-violet-400/50"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          style={{ borderTopColor: 'transparent', borderRightColor: 'transparent' }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            className="text-3xl"
            animate={{ rotateY: [0, 360] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            🪙
          </motion.span>
        </div>
      </div>

      <div className="text-center">
        <h3 className="text-xl font-bold text-white mb-2">Deploying Your Token</h3>
        <p className="text-sm text-white/50">Please wait while your token is being deployed to CKB network</p>
      </div>

      {/* Step progress */}
      <div className="w-full max-w-xs space-y-2">
        {deploySteps.map((step, i) => (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: -12 }}
            animate={{
              opacity: i <= currentStep ? 1 : 0.3,
              x: 0,
            }}
            transition={{ delay: i * 0.4, duration: 0.3 }}
            className="flex items-center gap-3"
          >
            <div
              className={`h-5 w-5 flex-shrink-0 rounded-full flex items-center justify-center text-xs transition-all ${
                i < currentStep
                  ? 'bg-emerald-500 text-white'
                  : i === currentStep
                  ? 'bg-violet-600 text-white'
                  : 'bg-white/10 text-white/30'
              }`}
            >
              {i < currentStep ? '✓' : i + 1}
            </div>
            <span
              className={`text-sm transition-colors ${
                i <= currentStep ? 'text-white' : 'text-white/30'
              }`}
            >
              {step}
            </span>
            {i === currentStep && (
              <motion.div
                className="h-1 w-1 rounded-full bg-violet-400"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.6, repeat: Infinity }}
              />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
