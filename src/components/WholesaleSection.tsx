import React from 'react'
import {
  ArrowUpRight,
  BadgePercent,
  Building2,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react'
import {
  calculatePackPricing,
  formatBRL,
  PACK_LABELS,
  PACK_SIZES,
  PRICE_BY_PACK,
} from '../data/products'
import { SaleMode } from '../types/store'
import { buildWhatsAppSupportUrl, WHATSAPP_DISPLAY } from '../utils/whatsapp'
import { LiquidButton, LiquidSurface } from './ui/LiquidGlassUI'

interface WholesaleSectionProps {
  saleMode: SaleMode
  onActivateWholesale: () => void
}

export const WholesaleSection: React.FC<WholesaleSectionProps> = ({
  saleMode,
  onActivateWholesale,
}) => {
  const officialPacks = PACK_SIZES.filter((p) => p > 1)

  return (
    <section id="atacado" className="scroll-mt-28 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200/30 bg-amber-300/10 px-3.5 py-1 text-xs font-semibold text-amber-200">
              <Building2 className="h-3.5 w-3.5" />
              <span>Varejo &amp; Atacado Mary Underwear</span>
            </div>
            <h2 className="font-display mt-3 text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
              Pacotes Fechados para Varejo e Atacado
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
              Todos os kits vão em <strong className="text-white">pacotes fechados</strong> (sem
              caixa), nos materiais <strong className="text-white">Cotton</strong> ou{' '}
              <strong className="text-white">Microfibra</strong>, nas cores{' '}
              <strong className="text-white">Branco, Preto e Azul Escuro</strong> e tamanhos{' '}
              <strong className="text-white">P, M, G, GG</strong> (Plus Size sob encomenda).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {saleMode !== 'atacado' && (
              <LiquidButton variant="champagne" size="md" onClick={onActivateWholesale}>
                <BadgePercent className="h-4 w-4" />
                <span>Ativar Modo Atacado</span>
              </LiquidButton>
            )}
            <a
              href={buildWhatsAppSupportUrl(
                'Olá, Mary Underwear! Gostaria de informações sobre compras no Atacado (pacotes fechados de Cotton e Microfibra).'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-4 py-2.5 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/25 hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Falar no WhatsApp {WHATSAPP_DISPLAY}</span>
            </a>
          </div>
        </div>

        {/* 3 Official Kit Cards (3, 6, 12) — 100% real data */}
        <div className="grid gap-5 md:grid-cols-3">
          {officialPacks.map((pack) => {
            const calc = calculatePackPricing(pack)
            const highlighted = pack === 12
            return (
              <LiquidSurface
                key={pack}
                variant={highlighted ? 'champagne' : 'default'}
                interactive
                rounded="3xl"
                className="p-6"
                innerClassName="flex flex-col"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold tracking-wider text-amber-200 uppercase">
                    {PACK_LABELS[pack].short}
                  </span>
                  <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                    {pack} unidades
                  </span>
                </div>

                <div className="mt-4">
                  <p className="text-3xl font-extrabold text-white">{formatBRL(calc.packPrice)}</p>
                  <p className="mt-1 text-sm font-semibold text-sky-200">
                    {formatBRL(calc.unitPrice)} por cueca
                  </p>
                  {calc.savings > 0 && (
                    <p className="mt-0.5 text-xs text-emerald-300">
                      Economia de {formatBRL(calc.savings)} em relação à unidade (
                      {PRICE_BY_PACK[1].formattedPackPrice})
                    </p>
                  )}
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-white/12 pt-5 text-xs text-slate-200">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-200" />
                    <span>Pacote fechado (sem caixa)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-200" />
                    <span>Materiais: Cotton ou Microfibra</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-200" />
                    <span>Cores: Branco, Preto e Azul Escuro • P, M, G, GG + Plus Size</span>
                  </li>
                </ul>

                <div className="mt-auto pt-6">
                  <LiquidButton
                    type="button"
                    variant={highlighted ? 'champagne' : 'glass'}
                    className="w-full"
                    onClick={() => {
                      document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                  >
                    <span>Escolher {PACK_LABELS[pack].short}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </LiquidButton>
                </div>
              </LiquidSurface>
            )
          })}
        </div>

        {/* Honest Wholesale Consultation Banner */}
        <div className="mt-8">
          <LiquidSurface variant="strong" rounded="3xl" className="p-6 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                  Pedidos em Quantidade ou Dúvidas sobre Atacado?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Monte seu carrinho normalmente ou fale direto com a vendedora pelo WhatsApp{' '}
                  <strong className="text-white">{WHATSAPP_DISPLAY}</strong> para combinar grandes
                  quantidades, pedidos Plus Size sob encomenda, formas de pagamento e envio.
                </p>
              </div>
              <a
                href={buildWhatsAppSupportUrl(
                  'Olá, Mary Underwear! Quero saber mais informações sobre pedidos no atacado e condições de envio.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="lg-pill-btn inline-flex shrink-0 items-center gap-2 rounded-full border border-emerald-300/80 bg-gradient-to-r from-emerald-400 to-green-300 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-[0_14px_34px_-10px_rgba(52,211,153,0.55)] transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chamar no WhatsApp {WHATSAPP_DISPLAY}</span>
              </a>
            </div>
          </LiquidSurface>
        </div>
      </div>
    </section>
  )
}
