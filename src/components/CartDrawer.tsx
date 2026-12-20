import React, { useState } from 'react'
import {
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Hash,
  MessageCircle,
  Minus,
  Package,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react'
import {
  AVAILABLE_COLORS,
  AVAILABLE_MATERIALS,
  AVAILABLE_SIZES,
  formatBRL,
  PACK_LABELS,
  PACK_SIZES,
  PLUS_SIZE_OPTION,
  PRICE_BY_PACK,
} from '../data/products'
import {
  CartItem,
  ColorName,
  MaterialType,
  PackSize,
  PaymentPreference,
  SaleMode,
  SizeOption,
} from '../types/store'
import {
  buildWhatsAppOrderUrl,
  buildWhatsAppSupportUrl,
  formatOrderMessage,
  generateUniqueOrderNumber,
  SavedOrder,
  saveOrderRecord,
  WHATSAPP_DISPLAY,
} from '../utils/whatsapp'
import { LiquidButton, LiquidSurface } from './ui/LiquidGlassUI'

interface CartDrawerProps {
  open: boolean
  onClose: () => void
  items: CartItem[]
  saleMode: SaleMode
  onUpdateQty: (cartKey: string, delta: number) => void
  onUpdateItemVariant: (
    cartKey: string,
    updates: {
      material?: MaterialType
      color?: ColorName
      size?: SizeOption
      packSize?: PackSize
    }
  ) => void
  onRemoveItem: (cartKey: string) => void
  onClearCart: () => void
}

const PAYMENT_OPTIONS: PaymentPreference[] = ['PIX', 'Cartão', 'A combinar no WhatsApp']

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  onClose,
  items,
  saleMode,
  onUpdateQty,
  onUpdateItemVariant,
  onRemoveItem,
  onClearCart,
}) => {
  const [dispatchedOrder, setDispatchedOrder] = useState<SavedOrder | null>(null)
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [paymentMethod, setPaymentMethod] = useState<PaymentPreference>('PIX')
  const [copiedSummary, setCopiedSummary] = useState(false)
  const [copiedCode, setCopiedCode] = useState(false)

  if (!open) return null

  const totalPieces = items.reduce((sum, item) => sum + item.packSize * item.quantity, 0)
  const subtotal = items.reduce((sum, item) => sum + item.packPrice * item.quantity, 0)
  const hasPlusSizeOrder = items.some((item) => item.size === PLUS_SIZE_OPTION)

  // Order is ONLY generated and saved at the exact moment it is dispatched to the seller's WhatsApp
  const handleDispatchToWhatsApp = (e: React.FormEvent) => {
    e.preventDefault()
    if (items.length === 0) return

    const order: SavedOrder = {
      orderNumber: generateUniqueOrderNumber(),
      createdAt: new Date().toISOString(),
      saleMode,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      paymentMethod,
      items: [...items],
      totalPieces,
      subtotal,
      finalTotal: subtotal,
      hasPlusSize: hasPlusSizeOrder,
    }

    saveOrderRecord(order)
    setDispatchedOrder(order)

    const whatsappUrl = buildWhatsAppOrderUrl(order)
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  const handleCopySummary = async () => {
    if (!dispatchedOrder) return
    try {
      await navigator.clipboard.writeText(formatOrderMessage(dispatchedOrder))
      setCopiedSummary(true)
      window.setTimeout(() => setCopiedSummary(false), 2000)
    } catch {
      // ignore
    }
  }

  const handleCopyOrderCode = async () => {
    if (!dispatchedOrder) return
    try {
      await navigator.clipboard.writeText(dispatchedOrder.orderNumber)
      setCopiedCode(true)
      window.setTimeout(() => setCopiedCode(false), 2000)
    } catch {
      // ignore
    }
  }

  const handleResetAndClose = () => {
    setDispatchedOrder(null)
    onClearCart()
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col p-3 sm:p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <LiquidSurface
          variant="strong"
          rounded="3xl"
          className="flex h-full flex-col overflow-hidden"
          innerClassName="flex flex-col"
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-white/15 px-5 py-4">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="h-5 w-5 text-sky-200" />
              <div>
                <h3 className="text-base font-bold text-white">Sua Sacola</h3>
                <p className="text-[11px] text-slate-300">
                  {dispatchedOrder
                    ? `Pedido #${dispatchedOrder.orderNumber}`
                    : `${totalPieces} ${totalPieces === 1 ? 'cueca' : 'cuecas'} • Modo ${
                        saleMode === 'atacado' ? 'Atacado' : 'Varejo'
                      }`}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar sacola"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Info ribbon */}
          {items.length > 0 && !dispatchedOrder && (
            <div className="flex items-center gap-2 border-b border-white/12 bg-slate-950/35 px-5 py-2.5 text-[11px] text-slate-300">
              <Package className="h-3.5 w-3.5 shrink-0 text-sky-200" />
              <span>
                Enviadas em <strong className="text-white">pacote fechado</strong> (sem caixa). O
                número do pedido é gerado ao enviar no WhatsApp.
              </span>
            </div>
          )}

          {/* Main Content */}
          {dispatchedOrder ? (
            <div className="flex flex-1 flex-col overflow-y-auto p-5 text-center sm:p-6">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-300/40 bg-emerald-400/15">
                <CheckCircle2 className="h-7 w-7 text-emerald-300" />
              </div>

              <h4 className="font-display mt-3 text-3xl font-semibold text-white">
                Pedido Enviado para o WhatsApp!
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                Seu pedido foi gerado e direcionado ao WhatsApp{' '}
                <strong className="text-white">{WHATSAPP_DISPLAY}</strong>. Informe ou mantenha o
                número abaixo na mensagem para a vendedora localizar seu pedido:
              </p>

              {/* Unique Order Number Highlight */}
              <div className="mt-4 rounded-2xl border border-sky-300/35 bg-sky-400/10 p-3.5">
                <span className="flex items-center justify-center gap-1 text-[10px] font-bold tracking-widest text-sky-200 uppercase">
                  <Hash className="h-3 w-3" />
                  Número Único do Pedido
                </span>
                <div className="mt-1 flex items-center justify-center gap-2">
                  <span className="font-mono text-xl font-extrabold tracking-wider text-white">
                    #{dispatchedOrder.orderNumber}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyOrderCode}
                    className="cursor-pointer rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-white hover:bg-white/20"
                  >
                    {copiedCode ? 'Copiado!' : 'Copiar Nº'}
                  </button>
                </div>
              </div>

              {/* Re-open WhatsApp link if popup was blocked */}
              <a
                href={buildWhatsAppOrderUrl(dispatchedOrder)}
                target="_blank"
                rel="noopener noreferrer"
                className="lg-pill-btn mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-300/80 bg-gradient-to-r from-emerald-400 via-emerald-300 to-green-300 px-5 py-3.5 text-sm font-extrabold text-slate-950 shadow-[0_14px_34px_-10px_rgba(52,211,153,0.65)] transition-transform hover:-translate-y-0.5 hover:brightness-105"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Abrir WhatsApp Novamente</span>
                <ExternalLink className="h-4 w-4" />
              </a>

              {/* Order Summary Preview */}
              <div className="mt-4 w-full rounded-2xl border border-white/15 bg-slate-950/55 p-3.5 text-left text-[11px] text-slate-300">
                <pre className="max-h-40 overflow-y-auto whitespace-pre-wrap font-sans leading-relaxed">
                  {formatOrderMessage(dispatchedOrder)}
                </pre>
              </div>

              <div className="mt-4 flex w-full flex-col gap-2">
                <LiquidButton variant="glass" onClick={handleCopySummary} className="w-full">
                  <Copy className="h-4 w-4" />
                  <span>{copiedSummary ? 'Mensagem Copiada!' : 'Copiar Mensagem do Pedido'}</span>
                </LiquidButton>
                <LiquidButton
                  variant="ghost"
                  onClick={handleResetAndClose}
                  className="w-full text-xs"
                >
                  <span>Limpar Sacola e Continuar Navegando</span>
                </LiquidButton>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-white/8">
                <ShoppingBag className="h-7 w-7 text-slate-300" />
              </div>
              <h4 className="mt-4 text-lg font-bold text-white">Sua sacola está vazia</h4>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Escolha Cotton ou Microfibra • Unidade {PRICE_BY_PACK[1].formattedPackPrice} ou
                pacotes fechados de 3 ({PRICE_BY_PACK[3].formattedPackPrice}), 6 (
                {PRICE_BY_PACK[6].formattedPackPrice}) e 12 ({PRICE_BY_PACK[12].formattedPackPrice}
                ). Cores Branco, Preto e Azul Escuro.
              </p>
              <div className="mt-6 flex flex-col gap-2.5">
                <LiquidButton variant="primary" onClick={onClose}>
                  <span>Ver Catálogo</span>
                </LiquidButton>
                <a
                  href={buildWhatsAppSupportUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-emerald-300 hover:text-emerald-200"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Tirar dúvidas no WhatsApp {WHATSAPP_DISPLAY}</span>
                </a>
              </div>
            </div>
          ) : (
            <>
              {/* Item list with inline Material, Color, Size & Kit selectors */}
              <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 sm:px-5">
                {items.map((item) => (
                  <div
                    key={item.cartKey}
                    className="rounded-2xl border border-white/15 bg-white/[0.06] p-3.5"
                  >
                    <div className="flex gap-3">
                      <img
                        src={item.productImage}
                        alt={item.productName}
                        className="h-16 w-16 shrink-0 rounded-xl border border-white/15 bg-[#f4f5f7] object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="truncate text-sm font-bold text-white">
                            {item.productName}
                          </h4>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.cartKey)}
                            aria-label="Remover item"
                            className="cursor-pointer text-slate-400 transition-colors hover:text-rose-300"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        {item.customSummary && (
                          <p className="mt-0.5 truncate text-[11px] text-slate-400">
                            {item.customSummary}
                          </p>
                        )}

                        {/* Quick pack selector inside cart */}
                        <div className="mt-2 flex flex-wrap items-center gap-1">
                          {PACK_SIZES.map((pack) => {
                            const active = item.packSize === pack
                            return (
                              <button
                                key={pack}
                                type="button"
                                onClick={() =>
                                  onUpdateItemVariant(item.cartKey, { packSize: pack })
                                }
                                className={`cursor-pointer rounded-md px-2 py-0.5 text-[10px] font-bold transition-all ${
                                  active
                                    ? 'bg-sky-200 text-slate-950'
                                    : 'bg-white/8 text-slate-300 hover:bg-white/15 hover:text-white'
                                }`}
                              >
                                {PACK_LABELS[pack].short}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Inline Material Selector: Cotton | Microfibra */}
                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/10 pt-2.5">
                      <span className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                        Tecido: <strong className="text-white">{item.material}</strong>
                      </span>
                      <div className="flex gap-1.5">
                        {AVAILABLE_MATERIALS.map((mat) => (
                          <button
                            key={mat}
                            type="button"
                            onClick={() =>
                              onUpdateItemVariant(item.cartKey, { material: mat })
                            }
                            className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition-all ${
                              item.material === mat
                                ? 'border-sky-200/80 bg-sky-200/20 text-sky-100'
                                : 'border-white/15 bg-white/[0.04] text-slate-300 hover:border-white/35'
                            }`}
                          >
                            {mat}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Inline Color Selector: Branco, Preto, Azul Escuro */}
                    <div className="mt-2.5">
                      <span className="mb-1.5 block text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                        Cor: <strong className="text-white">{item.color}</strong>
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {AVAILABLE_COLORS.map((c) => {
                          const active = item.color === c.name
                          return (
                            <button
                              key={c.name}
                              type="button"
                              onClick={() =>
                                onUpdateItemVariant(item.cartKey, { color: c.name })
                              }
                              className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-all ${
                                active
                                  ? 'border-white/80 bg-white/20 text-white'
                                  : 'border-white/15 bg-white/[0.04] text-slate-300 hover:border-white/35'
                              }`}
                            >
                              <span
                                className="h-2.5 w-2.5 rounded-full border border-white/40"
                                style={{ backgroundColor: c.hex }}
                              />
                              <span>{c.name}</span>
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {/* Inline Size Selector: P, M, G, GG, Plus Size (sob encomenda) */}
                    <div className="mt-2.5">
                      <span className="mb-1.5 block text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                        Tamanho: <strong className="text-white">{item.size}</strong>
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {AVAILABLE_SIZES.map((s) => {
                          const active = item.size === s
                          const isPlus = s === PLUS_SIZE_OPTION
                          return (
                            <button
                              key={s}
                              type="button"
                              onClick={() => onUpdateItemVariant(item.cartKey, { size: s })}
                              className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-all ${
                                active
                                  ? isPlus
                                    ? 'border-amber-200/80 bg-amber-200/20 text-amber-100'
                                    : 'border-white/80 bg-white/20 text-white'
                                  : isPlus
                                    ? 'border-amber-200/25 bg-amber-200/[0.06] text-amber-200/85 hover:border-amber-200/50'
                                    : 'border-white/15 bg-white/[0.04] text-slate-300 hover:border-white/35'
                              }`}
                            >
                              {s}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {/* Quantity & Price Row */}
                    <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5">
                      <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/45 px-1.5 py-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartKey, -1)}
                          aria-label="Diminuir quantidade"
                          className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-slate-200 hover:bg-white/15"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[20px] text-center text-xs font-bold text-white">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartKey, 1)}
                          aria-label="Aumentar quantidade"
                          className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-slate-200 hover:bg-white/15"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-sm font-extrabold text-white">
                          {formatBRL(item.packPrice * item.quantity)}
                        </p>
                        <p className="text-[10px] text-slate-400">
                          {formatBRL(item.unitPrice)}/cueca ({item.packSize * item.quantity} pçs)
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                {hasPlusSizeOrder && (
                  <div className="flex items-start gap-2 rounded-xl border border-amber-200/30 bg-amber-200/10 p-3 text-[11px] text-amber-100">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-200" />
                    <span>
                      Seu pedido inclui tamanho <strong>Plus Size (sob encomenda)</strong>.
                      Confirmaremos o prazo pelo WhatsApp {WHATSAPP_DISPLAY}.
                    </span>
                  </div>
                )}
              </div>

              {/* Checkout Footer — Order is generated ONLY when dispatched to WhatsApp */}
              <form
                onSubmit={handleDispatchToWhatsApp}
                className="space-y-3 border-t border-white/15 bg-slate-950/55 px-5 py-4"
              >
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Seu nome"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                    className="rounded-xl border border-white/15 bg-white/[0.07] px-3 py-2 text-xs text-white placeholder-slate-400 outline-none focus:border-sky-300/60"
                  />
                  <input
                    type="tel"
                    placeholder="Seu WhatsApp (DDD)"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    required
                    className="rounded-xl border border-white/15 bg-white/[0.07] px-3 py-2 text-xs text-white placeholder-slate-400 outline-none focus:border-sky-300/60"
                  />
                </div>

                {/* Payment preference (no fake discounts) */}
                <div>
                  <span className="mb-1.5 block text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                    Forma de pagamento desejada:
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {PAYMENT_OPTIONS.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setPaymentMethod(option)}
                        className={`cursor-pointer rounded-xl border px-2 py-1.5 text-[11px] font-semibold transition-all ${
                          paymentMethod === option
                            ? 'border-sky-300/70 bg-sky-400/20 text-white'
                            : 'border-white/15 bg-white/5 text-slate-300 hover:text-white'
                        }`}
                      >
                        {option === 'A combinar no WhatsApp' ? 'A combinar' : option}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Total */}
                <div className="flex items-baseline justify-between border-t border-white/12 pt-2.5 text-base font-extrabold text-white">
                  <span className="text-xs font-medium text-slate-300">
                    Total ({totalPieces} {totalPieces === 1 ? 'peça' : 'peças'})
                  </span>
                  <span>{formatBRL(subtotal)}</span>
                </div>

                <button
                  type="submit"
                  className="lg-pill-btn inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-emerald-300/80 bg-gradient-to-r from-emerald-400 via-emerald-300 to-green-300 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-[0_14px_34px_-10px_rgba(52,211,153,0.65)] transition-transform hover:-translate-y-0.5 hover:brightness-105"
                >
                  <MessageCircle className="h-4.5 w-4.5" />
                  <span>Enviar Pedido no WhatsApp</span>
                  <ExternalLink className="h-4 w-4" />
                </button>

                <a
                  href={buildWhatsAppSupportUrl(
                    'Olá, Mary Underwear! Estou na sacola e gostaria de tirar uma dúvida antes de enviar meu pedido.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 pt-0.5 text-[11px] font-semibold text-emerald-300 hover:text-emerald-200"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Dúvidas? Falar no WhatsApp {WHATSAPP_DISPLAY}</span>
                </a>
              </form>
            </>
          )}
        </LiquidSurface>
      </div>
    </div>
  )
}
