'use client';

import { useFormContext } from 'react-hook-form';
import { Globe, ExternalLink, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import { TokenFormData } from '@/types';
import { formatAddress, generateGradientFromSymbol } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface Step3ReviewProps {
  onDeploy: () => void;
  isDeploying: boolean;
}

export default function Step3Review({ onDeploy, isDeploying }: Step3ReviewProps) {
  const { getValues } = useFormContext<TokenFormData>();
  const values = getValues();
  const gradient = generateGradientFromSymbol(values.symbol || 'A');

  const socialLinks = [
    { icon: Globe, value: values.website, label: 'Website' },
    { icon: ExternalLink, value: values.twitter, label: 'Twitter' },
    { icon: MessageCircle, value: values.discord, label: 'Discord' },
    { icon: Send, value: values.telegram, label: 'Telegram' },
  ].filter((s) => s.value);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white mb-1">Review & Deploy</h2>
        <p className="text-sm text-white/50">Review your token details before deploying to the CKB network.</p>
      </div>

      {/* Token Preview Card */}
      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-6">
        <div className="flex items-center gap-4 mb-6">
          {values.logoUrl ? (
            <img src={values.logoUrl} alt="Logo" className="h-16 w-16 rounded-2xl object-cover shadow-lg" />
          ) : (
            <div className={cn('flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br text-white text-xl font-bold shadow-lg', gradient)}>
              {(values.symbol || '?').slice(0, 2)}
            </div>
          )}
          <div>
            <h3 className="text-2xl font-bold text-white">{values.name || '—'}</h3>
            <span className="text-violet-400 font-mono font-semibold">{values.symbol || '—'}</span>
          </div>
        </div>

        {values.description && (
          <p className="text-sm text-white/60 mb-6 leading-relaxed">{values.description}</p>
        )}

        <div className="grid grid-cols-2 gap-4 mb-4">
          <ReviewField label="Total Supply" value={Number(values.totalSupply || 0).toLocaleString()} />
          <ReviewField label="Decimals" value={String(values.decimals ?? '—')} />
          <div className="col-span-2">
            <ReviewField
              label="Owner Address"
              value={values.ownerAddress ? formatAddress(values.ownerAddress, 12) : '—'}
              mono
            />
          </div>
        </div>

        {socialLinks.length > 0 && (
          <div className="pt-4 border-t border-white/10">
            <p className="text-xs text-white/30 font-medium uppercase tracking-wider mb-3">Social Links</p>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map(({ icon: Icon, value, label }) => (
                <span key={label} className="flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-1.5 text-xs text-white/60">
                  <Icon size={12} />
                  {value}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Deploy checklist */}
      <div className="space-y-2">
        {[
          'Token will be deployed on CKB Testnet',
          'Owner address will receive all minted tokens',
          'Token data will be stored on-chain permanently',
          'Deployment requires a small CKB transaction fee',
        ].map((item) => (
          <div key={item} className="flex items-center gap-3 text-sm text-white/60">
            <CheckCircle2 size={15} className="text-emerald-400 flex-shrink-0" />
            {item}
          </div>
        ))}
      </div>

      {/* Deploy Button */}
      <button
        type="button"
        onClick={onDeploy}
        disabled={isDeploying}
        className="w-full flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 px-8 py-4 text-base font-semibold text-white shadow-2xl shadow-violet-500/30 hover:shadow-violet-500/50 transition-shadow disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isDeploying ? (
          <>
            <div className="h-5 w-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
            Deploying...
          </>
        ) : (
          'Deploy Token'
        )}
      </button>
    </div>
  );
}

function ReviewField({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <p className="text-xs text-white/30 font-medium uppercase tracking-wider mb-1">{label}</p>
      <p className={cn('text-sm font-medium text-white', mono && 'font-mono text-xs')}>{value}</p>
    </div>
  );
}
