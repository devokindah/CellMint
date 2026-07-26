import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { fromRawUnitString } from '@/lib/ckb/udtService';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatAddress(address: string, chars = 6): string {
  if (!address) return '';
  return `${address.slice(0, chars)}...${address.slice(-4)}`;
}

export function formatSupply(supply: string, decimals: number): string {
  const normalized = fromRawUnitString(supply, decimals);
  const [whole, fraction] = normalized.split('.');
  const wholeWithSeparators = BigInt(whole).toLocaleString();
  return fraction ? `${wholeWithSeparators}.${fraction}` : wholeWithSeparators;
}

export function formatRawAmount(supply: string): string {
  return BigInt(supply).toLocaleString();
}

export function formatShannonsAsCkb(shannons: string): string {
  return fromRawUnitString(shannons, 8);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatDateTime(dateStr: string): string {
  return new Date(dateStr).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function generateGradientFromSymbol(symbol: string): string {
  const colors = [
    'from-violet-500 to-purple-700',
    'from-blue-500 to-indigo-700',
    'from-cyan-500 to-blue-700',
    'from-purple-500 to-pink-700',
    'from-indigo-500 to-violet-700',
    'from-fuchsia-500 to-purple-700',
  ];
  const index = symbol.charCodeAt(0) % colors.length;
  return colors[index];
}
