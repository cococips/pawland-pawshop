export function formatRupiah(amount: number): string {
  return "Rp " + amount.toLocaleString("id-ID");
}

export function getTierDiscountRate(subtotal: number, promoClaimed: boolean): number {
  if (!promoClaimed) return 0;
  if (subtotal >= 1_000_000) return 0.1;
  if (subtotal >= 750_000) return 0.08;
  if (subtotal >= 500_000) return 0.05;
  return 0;
}

export function generateOrderId(): string {
  const num = Math.floor(1000 + Math.random() * 8999);
  return `PWL-2026-${num}`;
}
