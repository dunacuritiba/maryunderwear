import React, { useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react'
import {
  assetUrl,
  AVAILABLE_COLORS,
  calculatePackPricing,
  formatBRL,
  PACK_LABELS,
  PACK_SIZES,
  PRICE_BY_PACK,
} from '../data/products'
import { PackSize, SaleMode } from '../types/store'
import { buildWhatsAppSupportUrl, WHATSAPP_DISPLAY } from '../utils/whatsapp'
import { LiquidButton, LiquidLensPill, LiquidSurface } from './ui/LiquidGlassUI'

interface HeroSectionProps {
  saleMode: SaleMode
  activePackFilter: PackSize | null
  onSelectPackQuick: (pack: PackSize) => void
  onChangeSaleMode: (mode: SaleMode) => void
}

type HeroPreviewKey = 'kit3' | 'kit6' | 'kit12' | 'branco' | 'preto' | 'azul'

const HERO_PREVIEWS: {
  key: HeroPreviewKey
  label: string
  image: string
  caption: string
  isLight?: boolean
}[] = [
  {
    key: 'kit3',
    label: 'Pacote 3 un',
    image: assetUrl('images/kit-3-pacote.jpg'),
    caption: `Kit 3 em Pacote Fechado — ${PRICE_BY_PACK[3].formattedPackPrice}`,
  },
  {
    key: 'kit6',
    label: 'Pacote 6 un',
    image: assetUrl('images/kit-6-pacote.jpg'),
    caption: `Kit 6 em Pacote Fechado — ${PRICE_BY_PACK[6].formattedPackPrice}`,
  },
  {
    key: 'kit12',
    label: 'Pacote 12 un',
    image: assetUrl('images/kit-12-pacote.jpg'),
    caption: `Kit 12 em Pacote Fechado — ${PRICE_BY_PACK[12].formattedPackPrice} (${PRICE_BY_PACK[12].formattedUnitPrice}/un)`,
  },
  {
    key: 'branco',
    label: 'Branco',
    image: assetUrl('images/cueca-branco.jpg'),
    caption: `Modelo Basic For Man Branco — Unidade ${PRICE_BY_PACK[1].formattedPackPrice}`,
    isLight: true,
  },
  {
    key: 'preto',
    label: 'Preto',
    image: assetUrl('images/cueca-preto.jpg'),
    caption: `Modelo Basic For Man Preto — Unidade ${PRICE_BY_PACK[1].formattedPackPrice}`,
    isLight: true,
  },
  {
    key: 'azul',
    label: 'Azul Escuro',
    image: assetUrl('images/cueca-azul-escuro.jpg'),
    caption: `Modelo Basic For Man Azul Escuro — Unidade ${PRICE_BY_PACK[1].formattedPackPrice}`,
    isLight: true,
  },
]

export const HeroSection: React.FC<HeroSectionProps> = ({
  saleMode,
  activePackFilter,
  onSelectPackQuick,
  onChangeSaleMode,
}) => {
  const [activePreview, setActivePreview] = useState<HeroPreviewKey>('kit3')
  const kit12Pricing = calculatePackPricing(12)
  const currentPreview =
    HERO_PREVIEWS.find((p) => p.key === activePreview) ?? HERO_PREVIEWS[0]

  return (
    <section id="topo" className="relative px-4 pt-6 pb-12 sm:px-6 lg:px-8 lg:pt-10 lg:pb-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="space-y-6 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              {/* Authentic liquid-glass-react refractive lens pill */}
              <LiquidLensPill cornerRadius={999} padding="8px 18px">
                <Sparkles className="h-3.5 w-3.5 text-sky-200" />
                <span className="text-xs font-semibold tracking-wider text-white/95 uppercase">
                  Mary Underwear • Varejo &amp; Atacado
                </span>
              </LiquidLensPill>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold backdrop-blur-md ${
                  saleMode === 'atacado'
                    ? 'border-amber-200/35 bg-amber-300/15 text-amber-100'
                    : 'border-sky-200/30 bg-sky-300/15 text-sky-100'
                }`}
              >
                {saleMode === 'atacado' ? 'Atacado • Pacotes Fechados' : 'Cotton & Microfibra'}
              </span>
            </div>

            <h1 className="font-display text-4xl leading-[1.03] font-semibold tracking-tight text-white sm:text-5xl lg:text-[60px]">
              Cuecas em{' '}
              <span className="bg-gradient-to-r from-white via-sky-200 to-amber-100 bg-clip-text text-transparent">
                kits de 3, 6, 12
              </span>{' '}
              ou unidades.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
              Na <strong className="font-semibold text-white">Mary Underwear</strong>, você escolhe
              entre <strong className="text-white">Cotton</strong> ou{' '}
              <strong className="text-white">Microfibra</strong> por unidade a{' '}
              <strong className="text-white">{PRICE_BY_PACK[1].formattedPackPrice}</strong> ou nos
              kits em <strong className="text-sky-200">pacotes fechados</strong> de{' '}
              <strong className="text-sky-200">3 ({PRICE_BY_PACK[3].formattedPackPrice})</strong>,{' '}
              <strong className="text-sky-200">6 ({PRICE_BY_PACK[6].formattedPackPrice})</strong> e{' '}
              <strong className="text-amber-200">
                12 un ({PRICE_BY_PACK[12].formattedPackPrice})
              </strong>{' '}
              — nas cores <strong className="text-white">Branco, Preto e Azul Escuro</strong>.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <LiquidButton
                type="button"
                variant={saleMode === 'atacado' ? 'champagne' : 'primary'}
                size="lg"
                onClick={() =>
                  document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                <span>Explorar Catálogo</span>
                <ArrowRight className="h-4 w-4" />
              </LiquidButton>
              <LiquidButton
                type="button"
                variant="glass"
                size="lg"
                onClick={() =>
                  document.getElementById('monte-seu-kit')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                <Layers className="h-4 w-4 text-sky-200" />
                <span>Montar Pacote</span>
              </LiquidButton>
              <a
                href={buildWhatsAppSupportUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-4 py-2.5 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/25 hover:text-white"
              >
                <MessageCircle className="h-4 w-4 text-emerald-300" />
                <span>Dúvidas no WhatsApp • {WHATSAPP_DISPLAY}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onChangeSaleMode(saleMode === 'varejo' ? 'atacado' : 'varejo')}
                className="cursor-pointer text-xs font-semibold text-slate-300 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
              >
                {saleMode === 'varejo'
                  ? 'É revendedor? Ver modo Atacado →'
                  : 'Voltar para modo Varejo →'}
              </button>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <span>Cores oficiais:</span>
                {AVAILABLE_COLORS.map((c) => (
                  <span key={c.name} className="inline-flex items-center gap-1">
                    <span
                      className="h-3 w-3 rounded-full border border-white/40"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span className="text-[11px] text-slate-200">{c.name}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Trust Micro-strip */}
            <div className="grid grid-cols-3 gap-3 pt-1">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <PackageCheck className="h-4 w-4 shrink-0 text-sky-300" />
                <span>Pacotes fechados (sem caixa)</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Truck className="h-4 w-4 shrink-0 text-sky-300" />
                <span>Cotton &amp; Microfibra</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <ShieldCheck className="h-4 w-4 shrink-0 text-amber-200" />
                <span>P, M, G, GG + Plus Size</span>
              </div>
            </div>
          </div>

          {/* Right Editorial Visual Stage — Real BASIC FOR MAN Models & Sealed Packages */}
          <div className="relative lg:col-span-6">
            <LiquidSurface variant="strong" rounded="3xl" className="overflow-hidden p-3 sm:p-4">
              {/* Interactive Preview Switcher Pills */}
              <div className="mb-3 flex flex-wrap items-center justify-between gap-1.5">
                {HERO_PREVIEWS.map((item) => {
                  const active = activePreview === item.key
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setActivePreview(item.key)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition-all ${
                        active
                          ? 'bg-white text-slate-950 shadow-sm'
                          : 'bg-white/8 text-slate-200 hover:bg-white/16'
                      }`}
                    >
                      {item.label}
                    </button>
                  )
                })}
              </div>

              <div
                className={`relative overflow-hidden rounded-[22px] border border-white/15 ${
                  currentPreview.isLight ? 'bg-[#f4f5f7]' : 'bg-slate-950'
                }`}
              >
                <img
                  src={currentPreview.image}
                  alt={currentPreview.caption}
                  className="aspect-[16/12] w-full object-contain transition-all duration-500 sm:aspect-[16/11]"
                />
                <div
                  className={`pointer-events-none absolute inset-0 ${
                    currentPreview.isLight
                      ? 'bg-gradient-to-t from-slate-950/65 via-transparent to-transparent'
                      : 'bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent'
                  }`}
                />

                {/* Floating Glass Price Callout */}
                <div className="absolute right-3 bottom-3 left-3 sm:right-4 sm:bottom-4 sm:left-4">
                  <LiquidSurface
                    variant={saleMode === 'atacado' ? 'champagne' : 'default'}
                    rounded="2xl"
                    className="px-4 py-3 sm:px-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-[10px] font-semibold tracking-wider text-slate-200/85 uppercase">
                          Pacote Fechado • Cotton ou Microfibra
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-white">
                          {currentPreview.caption}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-xs font-bold text-white">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />
                        Kit 12: {formatBRL(kit12Pricing.unitPrice)}/un
                      </span>
                    </div>
                  </LiquidSurface>
                </div>
              </div>
            </LiquidSurface>
          </div>
        </div>

        {/* Quick Format Selector Strip: 1, 3, 6, 12 */}
        <div className="mt-10">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold tracking-[0.18em] text-slate-400 uppercase">
              Tabela Oficial Mary Underwear (Pacotes Fechados — Sem Caixa)
            </p>
            <span className="text-xs text-slate-400">
              Clique para aplicar o kit desejado no catálogo
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {PACK_SIZES.map((pack) => {
              const pricing = calculatePackPricing(pack)
              const isActive = activePackFilter === pack
              return (
                <button
                  key={pack}
                  type="button"
                  onClick={() => onSelectPackQuick(pack)}
                  className="cursor-pointer text-left"
                >
                  <LiquidSurface
                    variant={
                      isActive
                        ? saleMode === 'atacado'
                          ? 'champagne'
                          : 'strong'
                        : 'default'
                    }
                    interactive
                    rounded="2xl"
                    className={`p-4 ${isActive ? 'ring-2 ring-sky-300/60' : ''}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-xs font-semibold text-slate-300">
                          {PACK_LABELS[pack].full}
                        </span>
                        <div className="mt-1 flex items-baseline gap-1.5">
                          <span className="text-lg font-bold text-white sm:text-xl">
                            {formatBRL(pricing.packPrice)}
                          </span>
                        </div>
                      </div>
                      {pricing.discountPercent > 0 && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            saleMode === 'atacado'
                              ? 'bg-amber-200/90 text-slate-950'
                              : 'bg-sky-200/90 text-slate-950'
                          }`}
                        >
                          -{pricing.discountPercent}%
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-[11px] text-slate-300/85">
                      {pack === 1
                        ? `${pricing.formattedPackPrice} por unidade avulsa`
                        : `${pricing.formattedUnitPrice} por cueca`}
                    </p>
                  </LiquidSurface>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
