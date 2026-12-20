import { PackSize } from '../types/store'

/**
 * FONTE ÚNICA DE PREÇOS — MARY UNDERWEAR
 * Altere os valores apenas aqui: todas as tabelas, cards, banner,
 * montador de pacotes, carrinho, rodapé e mensagens de WhatsApp
 * são atualizados automaticamente.
 */
export const PACK_SIZES: PackSize[] = [1, 3, 6, 12]

export const FIXED_PACK_PRICES: Record<PackSize, number> = {
  1: 16.9,
  3: 39.9,
  6: 69.9,
  12: 89.9,
}

export const UNIT_BASE_PRICE = FIXED_PACK_PRICES[1]

export const PACK_LABELS: Record<PackSize, { short: string; full: string }> = {
  1: { short: '1 un', full: 'Unidade (1 un)' },
  3: { short: 'Kit 3', full: 'Kit 3 em Pacote Fechado' },
  6: { short: 'Kit 6', full: 'Kit 6 em Pacote Fechado' },
  12: { short: 'Kit 12', full: 'Kit 12 em Pacote Fechado' },
}

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

export interface PackPricingInfo {
  packSize: PackSize
  shortLabel: string
  fullLabel: string
  unitPrice: number
  packPrice: number
  rawOriginalTotal: number
  savings: number
  discountPercent: number
  formattedPackPrice: string
  formattedUnitPrice: string
  formattedSavings: string
}

export function calculatePackPricing(packSize: PackSize): PackPricingInfo {
  const packPrice = FIXED_PACK_PRICES[packSize]
  const rawOriginalTotal = Math.round(UNIT_BASE_PRICE * packSize * 100) / 100
  const unitPrice = Math.round((packPrice / packSize) * 100) / 100
  const savings = Math.max(0, Math.round((rawOriginalTotal - packPrice) * 100) / 100)
  const discountPercent =
    rawOriginalTotal > 0 ? Math.round((savings / rawOriginalTotal) * 100) : 0

  return {
    packSize,
    shortLabel: PACK_LABELS[packSize].short,
    fullLabel: PACK_LABELS[packSize].full,
    unitPrice,
    packPrice,
    rawOriginalTotal,
    savings,
    discountPercent,
    formattedPackPrice: formatBRL(packPrice),
    formattedUnitPrice: formatBRL(unitPrice),
    formattedSavings: formatBRL(savings),
  }
}

export const PRICE_TABLE_ROWS: PackPricingInfo[] = PACK_SIZES.map((packSize) =>
  calculatePackPricing(packSize)
)

export const PRICE_BY_PACK: Record<PackSize, PackPricingInfo> = {
  1: calculatePackPricing(1),
  3: calculatePackPricing(3),
  6: calculatePackPricing(6),
  12: calculatePackPricing(12),
}
