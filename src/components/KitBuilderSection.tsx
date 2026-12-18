import React, { useMemo, useState } from 'react'
import { Check, Layers, Minus, Plus, Shuffle, Sparkles, Trash2 } from 'lucide-react'
import {
  AVAILABLE_COLORS,
  AVAILABLE_MATERIALS,
  AVAILABLE_SIZES,
  calculatePackPricing,
  formatBRL,
  KIT_PACKAGE_IMAGES,
  PACK_LABELS,
  PACK_SIZES,
  PLUS_SIZE_OPTION,
} from '../data/products'
import { ColorName, MaterialType, PackSize, SaleMode, SizeOption } from '../types/store'
import { LiquidButton, LiquidSurface } from './ui/LiquidGlassUI'

interface KitBuilderSectionProps {
  saleMode: SaleMode
  onAddCustomKit: (params: {
    packSize: PackSize
    material: MaterialType
    size: SizeOption
    color: ColorName
    packPrice: number
    unitPrice: number
    summary: string
    coverImage: string
  }) => void
}

export const KitBuilderSection: React.FC<KitBuilderSectionProps> = ({
  saleMode,
  onAddCustomKit,
}) => {
  const [targetPack, setTargetPack] = useState<PackSize>(6)
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialType>('Cotton')
  const [selectedSize, setSelectedSize] = useState<SizeOption>('M')
  const [colorCounts, setColorCounts] = useState<Record<ColorName, number>>({
    Branco: 2,
    Preto: 2,
    'Azul Escuro': 2,
  })
  const [addedFeedback, setAddedFeedback] = useState(false)

  const totalSelected = useMemo(
    () => Object.values(colorCounts).reduce((acc, qty) => acc + qty, 0),
    [colorCounts]
  )

  const remaining = Math.max(0, targetPack - totalSelected)

  const handleChangeTargetPack = (pack: PackSize) => {
    setTargetPack(pack)
    setColorCounts((prev) => {
      let running = 0
      const next: Record<ColorName, number> = { Branco: 0, Preto: 0, 'Azul Escuro': 0 }
      for (const c of AVAILABLE_COLORS) {
        const current = prev[c.name] ?? 0
        if (current > 0 && running < pack) {
          const allowed = Math.min(current, pack - running)
          next[c.name] = allowed
          running += allowed
        }
      }
      return next
    })
  }

  const updateColorCount = (colorName: ColorName, delta: number) => {
    setColorCounts((prev) => {
      const current = prev[colorName] ?? 0
      if (delta > 0 && totalSelected >= targetPack) return prev
      return {
        ...prev,
        [colorName]: Math.max(0, current + delta),
      }
    })
  }

  const autoFillBalanced = () => {
    const order: ColorName[] = ['Preto', 'Azul Escuro', 'Branco']
    const next: Record<ColorName, number> = { Branco: 0, Preto: 0, 'Azul Escuro': 0 }
    for (let i = 0; i < targetPack; i++) {
      const c = order[i % order.length]
      next[c] += 1
    }
    setColorCounts(next)
  }

  const clearSelection = () =>
    setColorCounts({ Branco: 0, Preto: 0, 'Azul Escuro': 0 })

  const kitEconomics = useMemo(() => calculatePackPricing(targetPack), [targetPack])

  const selectedEntries = useMemo(
    () =>
      AVAILABLE_COLORS.filter((c) => colorCounts[c.name] > 0).map((c) => ({
        color: c,
        qty: colorCounts[c.name],
      })),
    [colorCounts]
  )

  const primaryColor: ColorName = selectedEntries[0]?.color.name ?? 'Preto'

  const handleConfirmKit = () => {
    if (totalSelected !== targetPack) return
    const summary = selectedEntries.map((e) => `${e.qty}x ${e.color.name}`).join(' • ')
    const coverImage =
      targetPack === 1 ? selectedEntries[0].color.image : KIT_PACKAGE_IMAGES[targetPack]

    onAddCustomKit({
      packSize: targetPack,
      material: selectedMaterial,
      size: selectedSize,
      color: primaryColor,
      packPrice: kitEconomics.packPrice,
      unitPrice: kitEconomics.unitPrice,
      summary,
      coverImage,
    })

    setAddedFeedback(true)
    window.setTimeout(() => setAddedFeedback(false), 1800)
  }

  return (
    <section id="monte-seu-kit" className="scroll-mt-28 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <LiquidSurface
          variant={saleMode === 'atacado' ? 'champagne' : 'strong'}
          rounded="3xl"
          className="p-5 sm:p-8 lg:p-10"
        >
          {/* Header */}
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-sky-200">
                <Layers className="h-3.5 w-3.5" />
                <span>Pacote Fechado Personalizado</span>
              </div>
              <h2 className="font-display mt-3 text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
                Monte seu Pacote com as Cores Reais
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
                Escolha <strong className="text-white">Cotton</strong> ou{' '}
                <strong className="text-white">Microfibra</strong>, defina a quantidade de cada cor
                (<strong className="text-white">Branco, Preto e Azul Escuro</strong>) e receba suas
                cuecas dobradas em <strong className="text-sky-200">pacote fechado</strong> (sem
                caixa).
              </p>
            </div>

            {/* Target Pack Switcher */}
            <div className="flex flex-wrap items-center gap-2">
              {PACK_SIZES.map((pack) => {
                const active = targetPack === pack
                const pCalc = calculatePackPricing(pack)
                return (
                  <button
                    key={pack}
                    type="button"
                    onClick={() => handleChangeTargetPack(pack)}
                    className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                      active
                        ? saleMode === 'atacado'
                          ? 'border-amber-100 bg-amber-200 text-slate-950 shadow-lg'
                          : 'border-white bg-white text-slate-950 shadow-lg'
                        : 'border-white/20 bg-white/8 text-slate-200 hover:bg-white/16'
                    }`}
                  >
                    {PACK_LABELS[pack].short} • {formatBRL(pCalc.packPrice)}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {/* Left: 3 Real Models Color Distribution */}
            <div className="space-y-4 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-300">Material:</span>
                  <div className="inline-flex rounded-full border border-white/20 bg-slate-950/50 p-1">
                    {AVAILABLE_MATERIALS.map((mat) => (
                      <button
                        key={mat}
                        type="button"
                        onClick={() => setSelectedMaterial(mat)}
                        className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-bold transition-all ${
                          selectedMaterial === mat
                            ? 'bg-sky-200 text-slate-950'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {mat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={autoFillBalanced}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    <Shuffle className="h-3.5 w-3.5 text-sky-200" />
                    <span>Dividir nas 3 Cores</span>
                  </button>
                  {totalSelected > 0 && (
                    <button
                      type="button"
                      onClick={clearSelection}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-slate-300 transition-colors hover:bg-white/12 hover:text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Limpar</span>
                    </button>
                  )}
                </div>
              </div>

              {/* 3 Authentic Model Cards */}
              <div className="grid gap-4 sm:grid-cols-3">
                {AVAILABLE_COLORS.map((color) => {
                  const qty = colorCounts[color.name]
                  return (
                    <div
                      key={color.name}
                      className={`flex flex-col rounded-2xl border p-3.5 transition-all ${
                        qty > 0
                          ? 'border-white/40 bg-white/14 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]'
                          : 'border-white/15 bg-slate-950/40 hover:border-white/25'
                      }`}
                    >
                      <div className="overflow-hidden rounded-xl border border-white/15 bg-[#f4f5f7]">
                        <img
                          src={color.image}
                          alt={`Cueca Boxer Basic ${color.name}`}
                          className="aspect-square w-full object-cover"
                        />
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div>
                          <h4 className="text-sm font-bold text-white">{color.name}</h4>
                          <p className="text-[11px] text-sky-200">
                            {selectedMaterial} • {formatBRL(kitEconomics.unitPrice)}/un
                          </p>
                        </div>
                        <span
                          className="h-4 w-4 rounded-full border border-white/40"
                          style={{ backgroundColor: color.hex }}
                        />
                      </div>

                      <div className="mt-3 flex items-center justify-between rounded-full border border-white/20 bg-slate-950/50 p-1">
                        <button
                          type="button"
                          onClick={() => updateColorCount(color.name, -1)}
                          disabled={qty === 0}
                          aria-label={`Remover uma cueca ${color.name}`}
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-35"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="text-sm font-extrabold text-white">
                          {qty} {qty === 1 ? 'un' : 'uns'}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateColorCount(color.name, 1)}
                          disabled={totalSelected >= targetPack}
                          aria-label={`Adicionar uma cueca ${color.name}`}
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/30 disabled:cursor-not-allowed disabled:opacity-35"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Right: Live Kit Summary Panel */}
            <div className="lg:col-span-4">
              <div className="flex h-full flex-col rounded-2xl border border-white/20 bg-slate-950/50 p-5 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-white">
                    {PACK_LABELS[targetPack].full}
                  </h3>
                  <span className="rounded-full bg-white/12 px-2.5 py-0.5 text-xs font-bold text-white">
                    {totalSelected}/{targetPack}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      saleMode === 'atacado'
                        ? 'bg-gradient-to-r from-amber-300 to-yellow-100'
                        : 'bg-gradient-to-r from-sky-400 to-white'
                    }`}
                    style={{ width: `${Math.min(100, (totalSelected / targetPack) * 100)}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-slate-300">
                  {remaining === 0 ? (
                    <span className="font-semibold text-emerald-300">
                      Pacote fechado completo! Pronto para adicionar.
                    </span>
                  ) : (
                    <span>
                      Faltam <strong className="text-white">{remaining}</strong>{' '}
                      {remaining === 1 ? 'cueca' : 'cuecas'} para fechar o pacote.
                    </span>
                  )}
                </p>

                {/* Chosen color mix */}
                <div className="mt-4 space-y-2">
                  {selectedEntries.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-white/15 p-3 text-center text-xs text-slate-400">
                      Escolha as quantidades de Branco, Preto e Azul Escuro ao lado.
                    </p>
                  ) : (
                    selectedEntries.map(({ color, qty }) => (
                      <div
                        key={color.name}
                        className="flex items-center justify-between rounded-xl bg-white/[0.06] px-3 py-2 text-xs"
                      >
                        <span className="flex items-center gap-2 text-slate-200">
                          <span
                            className="h-3 w-3 rounded-full border border-white/40"
                            style={{ backgroundColor: color.hex }}
                          />
                          <span>
                            {color.name} ({selectedMaterial})
                          </span>
                        </span>
                        <span className="font-bold text-white">{qty}x</span>
                      </div>
                    ))
                  )}
                </div>

                {/* Size selector */}
                <div className="mt-4">
                  <span className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Tamanho do Pacote:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {AVAILABLE_SIZES.map((size) => {
                      const isPlus = size === PLUS_SIZE_OPTION
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-semibold transition-all ${
                            selectedSize === size
                              ? isPlus
                                ? 'border-amber-200/80 bg-amber-200/20 text-amber-100'
                                : 'border-white/70 bg-white/22 text-white'
                              : isPlus
                                ? 'border-amber-200/25 bg-amber-200/[0.06] text-amber-200/85'
                                : 'border-white/15 bg-white/5 text-slate-300 hover:text-white'
                          }`}
                        >
                          {size}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Price readout */}
                <div className="mt-auto pt-5">
                  <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-3.5">
                    <div className="flex items-center justify-between text-xs text-slate-300">
                      <span>Tecido / Embalagem</span>
                      <span className="font-semibold text-white">
                        {selectedMaterial} • Pacote Fechado
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-baseline justify-between">
                      <span className="text-xs text-slate-300">Total do Pacote</span>
                      <span className="text-2xl font-extrabold text-white">
                        {totalSelected === targetPack ? formatBRL(kitEconomics.packPrice) : '—'}
                      </span>
                    </div>
                    {totalSelected === targetPack && (
                      <div className="mt-1 flex items-center justify-between text-[11px]">
                        <span className="text-sky-200">
                          {formatBRL(kitEconomics.unitPrice)} / cueca
                        </span>
                        {kitEconomics.savings > 0 && (
                          <span className="font-semibold text-emerald-300">
                            Economia de {formatBRL(kitEconomics.savings)}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <LiquidButton
                    type="button"
                    variant={saleMode === 'atacado' ? 'champagne' : 'primary'}
                    className="mt-4 w-full"
                    disabled={totalSelected !== targetPack}
                    onClick={handleConfirmKit}
                  >
                    {addedFeedback ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Pacote Adicionado à Sacola!</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        <span>
                          {totalSelected === targetPack
                            ? `Adicionar ${PACK_LABELS[targetPack].short} Personalizado`
                            : `Complete ${remaining} ${remaining === 1 ? 'peça' : 'peças'}`}
                        </span>
                      </>
                    )}
                  </LiquidButton>
                </div>
              </div>
            </div>
          </div>
        </LiquidSurface>
      </div>
    </section>
  )
}
