'use client';

import { useFormContext } from 'react-hook-form';
import { Globe, ExternalLink, MessageCircle, Send, Upload, X } from 'lucide-react';
import { TokenFormData } from '@/types';
import { useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export default function Step1Identity() {
  const {
    register,
    formState: { errors },
    setValue,
    watch,
  } = useFormContext<TokenFormData>();
  
  const [dragOver, setDragOver] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    setValue('logoUrl', url);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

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
        <h2 className="text-xl font-bold text-white mb-1">Token Identity</h2>
        <p className="text-sm text-white/50">Set up your token&apos;s basic information and branding.</p>
      </div>

      {/* Logo Upload */}
      <div>
        <label className="block text-sm font-medium text-white/70 mb-2">Token Logo</label>
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => fileRef.current?.click()}
          className={cn(
            'relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 cursor-pointer transition-all',
            dragOver ? 'border-violet-500 bg-violet-500/10' : 'border-white/10 hover:border-white/20 bg-white/3'
          )}
        >
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
          />
          {previewUrl ? (
            <div className="relative">
              <img src={previewUrl} alt="Logo preview" className="h-20 w-20 rounded-2xl object-cover shadow-lg" />
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); setPreviewUrl(null); setValue('logoUrl', ''); }}
                className="absolute -top-2 -right-2 rounded-full bg-red-500 p-1 text-white"
              >
                <X size={12} />
              </button>
            </div>
          ) : (
            <>
              <Upload size={24} className="text-white/30 mb-2" />
              <p className="text-sm text-white/50">Drop your logo here or <span className="text-violet-400">browse</span></p>
              <p className="text-xs text-white/30 mt-1">PNG, JPG, SVG up to 2MB</p>
            </>
          )}
        </div>
      </div>

      {/* Name + Symbol row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-white/70 mb-2">
            Token Name <span className="text-red-400">*</span>
          </label>
          <input
            {...register('name')}
            placeholder="e.g. MyToken"
            className={fieldClass(!!errors.name)}
          />
          {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-white/70 mb-2">
            Symbol <span className="text-red-400">*</span>
          </label>
          <input
            {...register('symbol')}
            placeholder="e.g. MTK"
            className={cn(fieldClass(!!errors.symbol), 'uppercase')}
            style={{ textTransform: 'uppercase' }}
          />
          {errors.symbol && <p className="mt-1.5 text-xs text-red-400">{errors.symbol.message}</p>}
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-white/70 mb-2">Description</label>
        <textarea
          {...register('description')}
          rows={3}
          placeholder="Describe your token's purpose and use case..."
          className={cn(fieldClass(false), 'resize-none')}
        />
      </div>

      {/* Socials */}
      <div>
        <label className="block text-sm font-medium text-white/70 mb-3">Social Links</label>
        <div className="space-y-3">
          {[
            { icon: Globe, field: 'website', placeholder: 'https://yourproject.xyz' },
            { icon: ExternalLink, field: 'twitter', placeholder: '@yourproject' },
            { icon: MessageCircle, field: 'discord', placeholder: 'discord.gg/yourproject' },
            { icon: Send, field: 'telegram', placeholder: 't.me/yourproject' },
          ].map(({ icon: Icon, field, placeholder }) => (
            <div key={field} className="relative">
              <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/30">
                <Icon size={16} />
              </div>
              <input
                {...register(field as keyof TokenFormData)}
                placeholder={placeholder}
                className={cn(fieldClass(false), 'pl-10')}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
