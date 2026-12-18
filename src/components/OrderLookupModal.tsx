import React, { useState } from 'react'
import { MessageCircle, Search, X } from 'lucide-react'
import { formatBRL, PACK_LABELS } from '../data/products'
import {
  buildWhatsAppOrderUrl,
  findOrderByNumber,
  getSavedOrders,
  SavedOrder,
  WHATSAPP_DISPLAY,
} from '../utils/whatsapp'
import { LiquidButton, LiquidSurface } from './ui/LiquidGlassUI'

interface OrderLookupModalProps {
  open: boolean
  onClose: () => void
}

export const OrderLookupModal: React.FC<OrderLookupModalProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState('')
  const [searched, setSearched] = useState(false)
  const [foundOrder, setFoundOrder] = useState<SavedOrder | null>(null)

  if (!open) return null

  const recentOrders = getSavedOrders().slice(0, 5)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const match = findOrderByNumber(query)
    setFoundOrder(match ?? null)
    setSearched(true)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <LiquidSurface variant="strong" rounded="3xl" className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Search className="h-5 w-5 text-sky-200" />
              <h3 className="font-display text-2xl font-semibold text-white">
                Buscar Pedido pelo Número
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar busca de pedidos"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            Digite o número único do pedido (ex.: <strong className="text-white">MU-20261218-XXXX</strong>)
            para consultar todos os itens, cores, tamanhos e reenviar para o WhatsApp{' '}
            <strong className="text-emerald-200">{WHATSAPP_DISPLAY}</strong>.
          </p>

          <form onSubmit={handleSearch} className="mt-4 flex gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ex: MU-20261218-A4B9"
              className="flex-1 rounded-xl border border-white/20 bg-white/[0.08] px-3.5 py-2.5 text-sm text-white uppercase placeholder-slate-400 outline-none focus:border-sky-300/70"
            />
            <LiquidButton type="submit" variant="primary" size="md">
              <Search className="h-4 w-4" />
              <span>Buscar</span>
            </LiquidButton>
          </form>

          {foundOrder ? (
            <div className="mt-5 rounded-2xl border border-emerald-300/30 bg-slate-950/55 p-4 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/12 pb-3">
                <div>
                  <span className="text-[10px] font-semibold text-emerald-300 uppercase">
                    Pedido encontrado
                  </span>
                  <p className="text-base font-extrabold text-white">#{foundOrder.orderNumber}</p>
                </div>
                <span className="rounded-full bg-white/12 px-2.5 py-1 text-[11px] font-bold text-sky-200 uppercase">
                  {foundOrder.saleMode} • {foundOrder.totalPieces} pçs
                </span>
              </div>

              <div className="mt-3 space-y-1 text-slate-300">
                <p>
                  <strong className="text-white">Cliente:</strong> {foundOrder.customerName} (
                  {foundOrder.customerPhone})
                </p>
                <p>
                  <strong className="text-white">Data:</strong>{' '}
                  {new Date(foundOrder.createdAt).toLocaleString('pt-BR')}
                </p>
              </div>

              <div className="mt-3 space-y-1.5 border-t border-white/10 pt-3">
                {foundOrder.items.map((item) => (
                  <div
                    key={item.cartKey}
                    className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.05] px-2.5 py-1.5"
                  >
                    <span className="text-slate-200">
                      {item.quantity}x {item.productName} ({PACK_LABELS[item.packSize].short} •{' '}
                      {item.material} • {item.color} • {item.size})
                    </span>
                    <span className="shrink-0 font-bold text-white">
                      {formatBRL(item.packPrice * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="text-sm font-extrabold text-white">
                  Total: {formatBRL(foundOrder.finalTotal)}
                </span>
                <a
                  href={buildWhatsAppOrderUrl(foundOrder)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 transition-colors hover:bg-emerald-400"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Abrir no WhatsApp</span>
                </a>
              </div>
            </div>
          ) : searched ? (
            <p className="mt-4 rounded-xl border border-white/15 bg-white/5 p-3 text-center text-xs text-slate-300">
              Nenhum pedido encontrado com esse número neste dispositivo.
            </p>
          ) : null}

          {recentOrders.length > 0 && (
            <div className="mt-5 border-t border-white/12 pt-4">
              <p className="mb-2 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                Pedidos recentes neste dispositivo
              </p>
              <div className="flex flex-wrap gap-2">
                {recentOrders.map((ord) => (
                  <button
                    key={ord.orderNumber}
                    type="button"
                    onClick={() => {
                      setQuery(ord.orderNumber)
                      setFoundOrder(ord)
                      setSearched(true)
                    }}
                    className="cursor-pointer rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-semibold text-sky-200 transition-colors hover:bg-white/16 hover:text-white"
                  >
                    #{ord.orderNumber} ({formatBRL(ord.finalTotal)})
                  </button>
                ))}
              </div>
            </div>
          )}
        </LiquidSurface>
      </div>
    </div>
  )
}
