const money = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const moneyCompact = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export function formatMoney(kopecks: number): string {
  return money.format(kopecks / 100);
}

export function formatMoneyCompact(kopecks: number): string {
  if (kopecks % 100 === 0) {
    return moneyCompact.format(kopecks / 100);
  }
  return formatMoney(kopecks);
}

export function formatQty(quantity: number, unit: string): string {
  return `${quantity} ${unit}`;
}

export function formatPositions(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} позиция`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} позиции`;
  return `${count} позиций`;
}

export function namesDiffer(clientName: string, supplierName: string | null): boolean {
  if (!supplierName) return false;
  return clientName.trim().toLocaleLowerCase('ru-RU') !== supplierName.trim().toLocaleLowerCase('ru-RU');
}
