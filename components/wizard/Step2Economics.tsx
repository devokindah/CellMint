'use client';

import { useFormContext, Controller } from 'react-hook-form';
import { Info } from 'lucide-react';
import { TokenFormData } from '@/types';
import { cn } from '@/lib/utils';
import { useWalletStore } from '@/lib/store/walletStore';

const DECIMAL_PRESETS = [0, 2, 6, 8, 18];

export default function Step2Economics() {
  const {
    register,
    control,
    setValue,
    formState: { errors },
  } = useFormContext<TokenFormData>();
  
  const { address } = useWalletStore();

  const fieldClass = (hasError: boolean) =>
    cn(
      'w-full rounded-xl border bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 transition-all',
      hasError
        ? 'border-red-500/50 focus:ring-red-500/30'
        : 'border-white/10 focus:ring-violet-500/30 focus:border-violet-500/50'
    );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white mb-1">Token Economics</h2>
        <p className="text-sm text-white/50">Configure the supply and ownership parameters of your token.</p>
      </div>

      {/* Total Supply */}
      <div>
        <label className="block text-sm font-medium text-white/70 mb-2">
          Initial Supply <span className="text-red-400">*</span>
        </label>
        <input
          {...register('totalSupply')}
          type="text"
          placeholder="e.g. 1000000"
          className={fieldClass(!!errors.totalSupply)}
        />
        {errors.totalSupply && <p className="mt-1.5 text-xs text-red-400">{errors.totalSupply.message}</p>}
        <p className="mt-1.5 text-xs text-white/30">
          Enter display units. CellMint converts this to raw xUDT units using the selected decimals.
        </p>
      </div>

      {/* Decimals */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-white/70">
            Decimals <span className="text-red-400">*</span>
          </label>
          <div className="flex items-center gap-1 text-xs text-white/30">
            <Info size={12} />
            <span>Common: 8 (like Bitcoin), 18 (like Ethereum)</span>
          </div>
        </div>
        <Controller
          name="decimals"
          control={control}
          render={({ field }) => (
            <div className="space-y-3">
              {/* Preset buttons */}
              <div className="flex gap-2 flex-wrap">
                {DECIMAL_PRESETS.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => field.onChange(d)}
                    className={cn(
                      'px-4 py-2 rounded-xl text-sm font-medium border transition-all',
                      field.value === d
                        ? 'bg-violet-600/20 border-violet-500/50 text-violet-300'
                        : 'bg-white/5 border-white/10 text-white/50 hover:bg-white/10 hover:text-white'
                    )}
                  >
                    {d}
                  </button>
                ))}
              </div>
              {/* Custom input */}
              <input
                type="number"
                value={field.value}
                onChange={(e) => field.onChange(Number(e.target.value))}
                min={0}
                max={18}
                placeholder="Custom (0-18)"
                className={fieldClass(!!errors.decimals)}
              />
            </div>
          )}
        />
        {errors.decimals && <p className="mt-1.5 text-xs text-red-400">{errors.decimals.message}</p>}
      </div>

      {/* Owner Address */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-white/70">
            Owner Address <span className="text-red-400">*</span>
          </label>
          {address && (
            <button
              type="button"
              onClick={() => setValue('ownerAddress', address)}
              className="text-xs text-violet-400 hover:text-violet-300 transition-colors"
            >
              Use connected wallet
            </button>
          )}
        </div>
        <input
          {...register('ownerAddress')}
          placeholder="ckb1qz..."
          className={cn(fieldClass(!!errors.ownerAddress), 'font-mono text-xs')}
        />
        {errors.ownerAddress && (
          <p className="mt-1.5 text-xs text-red-400">{errors.ownerAddress.message}</p>
        )}
        <p className="mt-1.5 text-xs text-white/30">
          This address becomes the xUDT owner and receives the initial issuance in the local ledger.
        </p>
      </div>

      {/* Info box */}
      <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-4 flex gap-3">
        <Info size={16} className="text-blue-400 flex-shrink-0 mt-0.5" />
        <div className="text-sm text-blue-300/70">
          <strong className="text-blue-300">Note:</strong> This build simulates xUDT behavior locally. Decimals determine
          the raw on-ledger amount stored for every deploy, mint, transfer, and burn.
        </div>
      </div>
    </div>
  );
}
