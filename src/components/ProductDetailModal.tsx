import React, { useState } from 'react'
import { Check, Plus, Ruler, X } from 'lucide-react'
import {
  AVAILABLE_COLORS,
  AVAILABLE_MATERIALS,
  AVAILABLE_SIZES,
  calculatePackPricing,
  COLOR_IMAGE_MAP,
  formatBRL,
  KIT_PACKAGE_IMAGES,
  PACK_LABELS,
  PACK_SIZES,
  PLUS_SIZE_OPTION,
} from '../data/products'
import { ColorName, MaterialType, PackSize, Product, SaleMode, SizeOption } from '../types/store'
import { LiquidButton, LiquidSurface } from './ui/LiquidGlassUI'

interface ProductDetailModalProps {
  product: Product | null
  initialPack: PackSize
  saleMode: SaleMode
  onClose: () => void
  onAddToCart: (params: {
    product: Product
    material: MaterialType
    packSize: PackSize
    size: SizeOption
    color: ColorName
    resolvedImage: string
  }) => void
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  initialPack,
  saleMode,
  onClose,
  onAddToCart,
}) => {
  const [packSize, setPackSize] = useState<PackSize>(initialPack)
  const [material, setMaterial] = useState<MaterialType>(product?.defaultMaterial ?? 'Cotton')
  const [size, setSize] = useState<SizeOption>('M')
  const [color, setColor] = useState<ColorName>(product?.defaultColor ?? 'Preto')

  React.useEffect(() => {
    if (product) {
      setPackSize(initialPack)
      setMaterial(product.defaultMaterial)
      setColor(product.defaultColor ?? 'Preto')
      setSize('M')
    }
  }, [product, initialPack])

  if (!product) return null

  const pricing = calculatePackPricing(packSize)
  const displayImage = product.useColorImage
    ? COLOR_IMAGE_MAP[color]
    : packSize === 1
      ? COLOR_IMAGE_MAP[color]
      : KIT_PACKAGE_IMAGES[packSize]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-4xl overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <LiquidSurface variant="strong" rounded="3xl" className="p-5 sm:p-7">
          <div className="mb-4 flex items-center justify-between">
            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-sky-200">
              {material} • Pacote Fechado (sem caixa)
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar detalhes"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-6 md:grid-cols-12">
            <div className="md:col-span-5">
              <div
                className={`overflow-hidden rounded-2xl border border-white/15 ${
                  displayImage.includes('cueca-') ? 'bg-[#f4f5f7]' : 'bg-slate-950'
                }`}
              >
                <img
                  src={displayImage}
                  alt={product.name}
                  className="aspect-square w-full object-cover"
                />
              </div>

              <div className="mt-4 rounded-2xl border border-white/12 bg-slate-950/45 p-3.5 text-xs">
                <p className="font-semibold text-white">Material ({material})</p>
                <p className="mt-1 text-slate-300">{product.descriptionByMaterial[material]}</p>
              </div>
            </div>

            <div className="flex flex-col md:col-span-7">
              <h3 className="font-display text-3xl font-semibold text-white">{product.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{product.description}</p>

              {/* Highlights */}
              <ul className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {product.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-slate-200">
                    <Check className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Material choice */}
              <div className="mt-4">
                <span className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Material do Tecido:
                </span>
                <div className="inline-flex gap-2">
                  {AVAILABLE_MATERIALS.map((mat) => (
                    <button
                      key={mat}
                      type="button"
                      onClick={() => setMaterial(mat)}
                      className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-bold transition-all ${
                        material === mat
                          ? 'border-sky-200 bg-sky-200 text-slate-950'
                          : 'border-white/15 bg-white/5 text-slate-300 hover:text-white'
                      }`}
                    >
                      {mat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Pack Comparison Grid */}
              <div className="mt-4">
                <p className="mb-2 text-xs font-semibold text-slate-300">
                  Escolha o Pacote Fechado ou Unidade:
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {PACK_SIZES.map((p) => {
                    const pCalc = calculatePackPricing(p)
                    const active = packSize === p
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPackSize(p)}
                        className={`cursor-pointer rounded-2xl border p-2.5 text-left transition-all ${
                          active
                            ? saleMode === 'atacado'
                              ? 'border-amber-200 bg-amber-200/20 text-white'
                              : 'border-white bg-white/20 text-white'
                            : 'border-white/15 bg-white/[0.04] text-slate-300 hover:border-white/30'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold">{PACK_LABELS[p].short}</span>
                          {pCalc.discountPercent > 0 && (
                            <span className="text-[10px] font-bold text-emerald-300">
                              -{pCalc.discountPercent}%
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm font-extrabold text-white">
                          {formatBRL(pCalc.packPrice)}
                        </p>
                        <p className="text-[10px] text-slate-300">
                          {formatBRL(pCalc.unitPrice)}/un
                        </p>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Color & Size */}
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <span className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Cor: <strong className="text-white">{color}</strong>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {AVAILABLE_COLORS.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setColor(c.name)}
                        className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-all ${
                          color === c.name
                            ? 'border-white/70 bg-white/20 text-white'
                            : 'border-white/15 bg-white/5 text-slate-300 hover:text-white'
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-white/40"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span>{c.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                    <Ruler className="h-3.5 w-3.5 text-sky-200" />
                    Tamanho:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {AVAILABLE_SIZES.map((s) => {
                      const isPlus = s === PLUS_SIZE_OPTION
                      return (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSize(s)}
                          className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-semibold transition-all ${
                            size === s
                              ? isPlus
                                ? 'border-amber-200/80 bg-amber-200/20 text-amber-100'
                                : 'border-white/70 bg-white/22 text-white'
                              : isPlus
                                ? 'border-amber-200/25 bg-amber-200/[0.06] text-amber-200/85'
                                : 'border-white/15 bg-white/5 text-slate-300 hover:text-white'
                          }`}
                        >
                          {s}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Footer CTA */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4">
                <div>
                  <span className="text-xs text-slate-400">{PACK_LABELS[packSize].full}</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-extrabold text-white">
                      {formatBRL(pricing.packPrice)}
                    </span>
                    <span className="text-xs text-sky-200">
                      ({formatBRL(pricing.unitPrice)}/cueca)
                    </span>
                  </div>
                </div>

                <LiquidButton
                  type="button"
                  variant={saleMode === 'atacado' ? 'champagne' : 'primary'}
                  size="lg"
                  onClick={() => {
                    onAddToCart({
                      product,
                      material,
                      packSize,
                      size,
                      color,
                      resolvedImage: displayImage,
                    })
                    onClose()
                  }}
                >
                  <Plus className="h-4 w-4" />
                  <span>Adicionar à Sacola</span>
                </LiquidButton>
              </div>
            </div>
          </div>
        </LiquidSurface>
      </div>
    </div>
  )
}
