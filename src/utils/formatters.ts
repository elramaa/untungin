const currencyFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const compactNumberFormatter = new Intl.NumberFormat('id-ID', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export function formatRupiah(value: number): string {
  if (!Number.isFinite(value)) return 'Rp 0';
  return currencyFormatter.format(Math.round(value));
}

export function formatRupiahCompact(value: number): string {
  if (!Number.isFinite(value)) return 'Rp 0';
  const abs = Math.abs(value);
  const sign = value < 0 ? '-' : '';
  if (abs >= 1_000_000_000) {
    return `${sign}Rp ${(abs / 1_000_000_000).toFixed(1).replace('.', ',')} M`;
  }
  if (abs >= 1_000_000) {
    return `${sign}Rp ${(abs / 1_000_000).toFixed(1).replace('.', ',')} jt`;
  }
  if (abs >= 1_000) {
    return `${sign}Rp ${(abs / 1_000).toFixed(0)} rb`;
  }
  return formatRupiah(value);
}

export function formatNumber(value: number): string {
  if (!Number.isFinite(value)) return '0';
  return compactNumberFormatter.format(Math.round(value));
}

export function formatPercentage(
  value: number,
  options?: { showSign?: boolean; decimals?: number }
): string {
  const decimals = options?.decimals ?? 1;
  const showSign = options?.showSign ?? false;
  if (!Number.isFinite(value)) return '0%';
  const rounded = Number(value.toFixed(decimals));
  const prefix = showSign && rounded > 0 ? '+' : '';
  return `${prefix}${rounded.toFixed(decimals).replace('.', ',')}%`;
}

export function formatDateId(dateString: string): string {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}
