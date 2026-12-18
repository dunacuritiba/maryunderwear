import { formatBRL, PACK_LABELS, PLUS_SIZE_OPTION } from '../data/products'
import { CartItem, PaymentPreference, SaleMode } from '../types/store'

export const WHATSAPP_PHONE_DIGITS = '5541991980140'
export const WHATSAPP_DISPLAY = '(41) 99198-0140'

export interface SavedOrder {
  orderNumber: string
  createdAt: string
  saleMode: SaleMode
  customerName: string
  customerPhone: string
  paymentMethod: PaymentPreference
  items: CartItem[]
  totalPieces: number
  subtotal: number
  finalTotal: number
  hasPlusSize: boolean
}

const ORDERS_STORAGE_KEY = 'mary-underwear-orders'

export function getSavedOrders(): SavedOrder[] {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY)
    return raw ? (JSON.parse(raw) as SavedOrder[]) : []
  } catch {
    return []
  }
}

export function saveOrderRecord(order: SavedOrder): void {
  try {
    const existing = getSavedOrders()
    const next = [order, ...existing.filter((o) => o.orderNumber !== order.orderNumber)].slice(
      0,
      100
    )
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(next))
  } catch {
    // ignore storage errors
  }
}

export function findOrderByNumber(query: string): SavedOrder | undefined {
  const normalized = query.trim().toUpperCase().replace(/^#/, '')
  if (!normalized) return undefined
  return getSavedOrders().find((o) => o.orderNumber.toUpperCase() === normalized)
}

export function generateUniqueOrderNumber(): string {
  const existing = new Set(getSavedOrders().map((o) => o.orderNumber))
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'

  for (let attempt = 0; attempt < 20; attempt++) {
    let suffix = ''
    for (let i = 0; i < 4; i++) {
      suffix += chars[Math.floor(Math.random() * chars.length)]
    }
    const candidate = `MU-${y}${m}${d}-${suffix}`
    if (!existing.has(candidate)) {
      return candidate
    }
  }

  return `MU-${y}${m}${d}-${Date.now().toString().slice(-4)}`
}

export function formatOrderMessage(order: SavedOrder): string {
  const lines = [
    `Olá, Mary Underwear! Gostaria de enviar meu pedido:`,
    ``,
    `*PEDIDO Nº: #${order.orderNumber}*`,
    `Modalidade: ${order.saleMode === 'atacado' ? 'ATACADO' : 'VAREJO'}`,
    `Cliente: ${order.customerName}`,
    `WhatsApp: ${order.customerPhone}`,
    ``,
    `*ITENS (Cuecas dobradas em pacote fechado):*`,
    ...order.items.map(
      (i) =>
        `• ${i.quantity}x ${i.productName} | ${PACK_LABELS[i.packSize].short} | Tecido: ${i.material} | Cor: ${i.color} | Tam: ${i.size} — ${formatBRL(i.packPrice * i.quantity)}${i.customSummary ? ` (${i.customSummary})` : ''}`
    ),
    ``,
    ...(order.hasPlusSize || order.items.some((i) => i.size === PLUS_SIZE_OPTION)
      ? [`⚠️ *Obs.: Contém tamanho Plus Size (sob encomenda).*`, ``]
      : []),
    `Total de cuecas: ${order.totalPieces} ${order.totalPieces === 1 ? 'peça' : 'peças'}`,
    `Forma de pagamento desejada: ${order.paymentMethod}`,
    `*TOTAL DOS ITENS: ${formatBRL(order.finalTotal)}*`,
  ]
  return lines.join('\n')
}

export function buildWhatsAppOrderUrl(order: SavedOrder): string {
  const text = encodeURIComponent(formatOrderMessage(order))
  return `https://wa.me/${WHATSAPP_PHONE_DIGITS}?text=${text}`
}

export function buildWhatsAppSupportUrl(customText?: string): string {
  const message =
    customText ??
    'Olá, Mary Underwear! Gostaria de tirar dúvidas e pedir informações sobre as cuecas e kits.'
  return `https://wa.me/${WHATSAPP_PHONE_DIGITS}?text=${encodeURIComponent(message)}`
}
