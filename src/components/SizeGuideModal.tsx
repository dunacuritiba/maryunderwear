import React from 'react'
import { MessageCircle, Ruler, X } from 'lucide-react'
import { AVAILABLE_COLORS, AVAILABLE_MATERIALS } from '../data/products'
import { buildWhatsAppSupportUrl, WHATSAPP_DISPLAY } from '../utils/whatsapp'
import { LiquidSurface } from './ui/LiquidGlassUI'

interface SizeGuideModalProps {
  open: boolean
  onClose: () => void
}

const STANDARD_SIZES = ['P', 'M', 'G', 'GG']

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ open, onClose }) => {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div className="w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
        <LiquidSurface variant="strong" rounded="3xl" className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Ruler className="h-5 w-5 text-sky-200" />
              <h3 className="font-display text-2xl font-semibold text-white">
                Tamanhos Disponíveis
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar tamanhos disponíveis"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 space-y-4 text-xs text-slate-300">
            <div className="rounded-2xl border border-white/15 bg-slate-950/45 p-4">
              <p className="font-semibold text-white">Grade Padrão</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {STANDARD_SIZES.map((s) => (
                  <span
                    key={s}
                    className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold text-white"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-amber-200/30 bg-amber-200/10 p-4 text-amber-100">
              <p className="font-semibold text-amber-100">Plus Size (sob encomenda)</p>
              <p className="mt-1 leading-relaxed">
                Também trabalhamos com tamanhos Plus Size sob encomenda. Basta selecionar a opção{' '}
                <strong>Plus Size (sob encomenda)</strong> no produto ou no carrinho, ou confirmar
                diretamente pelo WhatsApp.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-2xl border border-white/12 bg-white/[0.04] p-4">
              <div>
                <p className="font-semibold text-white">Materiais</p>
                <p className="mt-1">{AVAILABLE_MATERIALS.join(' e ')}</p>
              </div>
              <div>
                <p className="font-semibold text-white">Cores</p>
                <p className="mt-1">{AVAILABLE_COLORS.map((c) => c.name).join(', ')}</p>
              </div>
            </div>

            <a
              href={buildWhatsAppSupportUrl(
                'Olá, Mary Underwear! Gostaria de ajuda para escolher o tamanho ideal das cuecas.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/20 px-4 py-2.5 text-xs font-bold text-emerald-200 transition-colors hover:bg-emerald-500/30 hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Tirar dúvida de tamanho no WhatsApp {WHATSAPP_DISPLAY}</span>
            </a>
          </div>
        </LiquidSurface>
      </div>
    </div>
  )
}
