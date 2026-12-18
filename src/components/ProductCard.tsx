import React, { useEffect, useState } from 'react'
import { Check, Eye, Plus } from 'lucide-react'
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

interface ProductCardProps {
  product: Product
  saleMode: SaleMode
  preferredPack: PackSize | null
  onAddToCart: (params: {
    product: Product
    material: MaterialType
    packSize: PackSize
    size: SizeOption
    color: ColorName
    resolvedImage: string
  }) => void
  onOpenDetail: (product: Product, packSize: PackSize) => void
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  saleMode,
  preferredPack,
  onAddToCart,
  onOpenDetail,
}) => {
  const [selectedPack, setSelectedPack] = useState<PackSize>(
    preferredPack ?? product.featuredPack
  )
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialType>(product.defaultMaterial)
  const [selectedSize, setSelectedSize] = useState<SizeOption>('M')
  const [selectedColor, setSelectedColor] = useState<ColorName>(product.defaultColor ?? 'Preto')
  const [justAdded, setJustAdded] = useState(false)

  useEffect(() => {
    if (preferredPack) {
      setSelectedPack(preferredPack)
    }
  }, [preferredPack])

  const pricing = calculatePackPricing(selectedPack)

  const displayImage = product.useColorImage
    ? COLOR_IMAGE_MAP[selectedColor]
    : selectedPack === 1
      ? COLOR_IMAGE_MAP[selectedColor]
      : KIT_PACKAGE_IMAGES[selectedPack]

  const isLightStudioProduct = displayImage.includes('cueca-')

  const handleAdd = () => {
    onAddToCart({
      product,
      material: selectedMaterial,
      packSize: selectedPack,
      size: selectedSize,
      color: selectedColor,
      resolvedImage: displayImage,
    })
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 1400)
  }

  return (
    <LiquidSurface
      variant={saleMode === 'atacado' && selectedPack === 12 ? 'champagne' : 'default'}
      interactive
      rounded="3xl"
      className="h-full overflow-hidden p-3.5 sm:p-4"
      innerClassName="flex flex-col"
    >
      {/* Image Stage */}
      <div
        className={`group relative overflow-hidden rounded-2xl border border-white/20 ${
          isLightStudioProduct ? 'bg-[#f4f5f7]' : 'bg-slate-900/70'
        }`}
      >
        <img
          src={displayImage}
          alt={`${product.name} — ${selectedColor} (${selectedMaterial})`}
          className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div
          className={`pointer-events-none absolute inset-0 ${
            isLightStudioProduct
              ? 'bg-gradient-to-t from-slate-950/45 via-transparent to-slate-950/10'
              : 'bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/20'
          }`}
        />

        {/* Top badges */}
        <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
          {product.badge && (
            <span className="rounded-full border border-white/25 bg-slate-950/70 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
              {product.badge}
            </span>
          )}
          {pricing.savings > 0 && (
            <span
              className={`ml-auto rounded-full px-2.5 py-1 text-[11px] font-bold shadow-lg ${
                saleMode === 'atacado'
                  ? 'bg-amber-200/95 text-slate-950'
                  : 'bg-sky-200/95 text-slate-950'
              }`}
            >
              {pricing.discountPercent > 0 ? `-${pricing.discountPercent}%` : 'Kit Promo'}
            </span>
          )}
        </div>

        {/* Bottom quick inspect */}
        <div className="absolute right-3 bottom-3 flex items-center justify-end">
          <button
            type="button"
            onClick={() => onOpenDetail(product, selectedPack)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-slate-950/70 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-slate-900/90"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Detalhes</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-sky-200/90">
          <span>Material: {selectedMaterial}</span>
          <span className="text-slate-400">
            {selectedPack === 1 ? 'Unidade' : 'Pacote fechado'}
          </span>
        </div>

        <h3 className="mt-1 text-lg font-bold tracking-tight text-white">{product.name}</h3>
        <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-slate-300/85">
          {product.subtitle}
        </p>

        {/* Material Selector (when switchable) */}
        {product.allowMaterialSwitch && (
          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-slate-300">Tecido:</span>
            <div className="grid grid-cols-2 gap-1 rounded-full border border-white/15 bg-slate-950/45 p-0.5">
              {AVAILABLE_MATERIALS.map((mat) => (
                <button
                  key={mat}
                  type="button"
                  onClick={() => setSelectedMaterial(mat)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition-all ${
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
        )}

        {/* Pack Selector: 1 | 3 | 6 | 12 */}
        <div className="mt-3.5">
          <div className="mb-1.5 flex items-center justify-between text-[11px]">
            <span className="font-semibold text-slate-300">Formato:</span>
            <span className="text-slate-400">{PACK_LABELS[selectedPack].full}</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5 rounded-2xl border border-white/15 bg-slate-950/40 p-1">
            {PACK_SIZES.map((pack) => {
              const active = selectedPack === pack
              return (
                <button
                  key={pack}
                  type="button"
                  onClick={() => setSelectedPack(pack)}
                  className={`cursor-pointer rounded-xl py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? saleMode === 'atacado'
                        ? 'bg-amber-200 text-slate-950 shadow-sm'
                        : 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {PACK_LABELS[pack].short}
                </button>
              )
            })}
          </div>
        </div>

        {/* Color Swatches: Branco, Preto, Azul Escuro */}
        <div className="mt-3.5 flex items-center justify-between gap-2">
          <span className="truncate text-[11px] text-slate-300">
            Cor: <strong className="font-semibold text-white">{selectedColor}</strong>
          </span>
          <div className="flex shrink-0 items-center gap-1.5">
            {AVAILABLE_COLORS.map((color) => {
              const active = selectedColor === color.name
              return (
                <button
                  key={color.name}
                  type="button"
                  title={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  className={`flex h-6 cursor-pointer items-center gap-1 rounded-full border px-2 text-[10px] font-semibold transition-all ${
                    active
                      ? 'border-white bg-white/20 text-white ring-1 ring-sky-300/60'
                      : 'border-white/20 bg-white/[0.05] text-slate-300 hover:border-white/40'
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-white/40"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span>{color.name === 'Azul Escuro' ? 'Azul' : color.name}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Size Pills: P, M, G, GG + Plus Size (sob encomenda) */}
        <div className="mt-3">
          <div className="flex flex-wrap gap-1.5">
            {AVAILABLE_SIZES.map((size) => {
              const active = selectedSize === size
              const isPlus = size === PLUS_SIZE_OPTION
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-all ${
                    active
                      ? isPlus
                        ? 'border-amber-200/80 bg-amber-200/20 text-amber-100'
                        : 'border-white/60 bg-white/20 text-white'
                      : isPlus
                        ? 'border-amber-200/25 bg-amber-200/[0.06] text-amber-200/85 hover:border-amber-200/50'
                        : 'border-white/12 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {size}
                </button>
              )
            })}
          </div>
        </div>

        {/* Pricing + CTA */}
        <div className="mt-auto pt-4">
          <div className="mb-3 flex items-end justify-between border-t border-white/10 pt-3">
            <div>
              {pricing.savings > 0 && (
                <span className="block text-[11px] text-slate-400 line-through">
                  {formatBRL(pricing.rawOriginalTotal)}
                </span>
              )}
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-extrabold tracking-tight text-white">
                  {formatBRL(pricing.packPrice)}
                </span>
              </div>
              <span
                className={`text-[11px] font-semibold ${
                  saleMode === 'atacado' ? 'text-amber-200' : 'text-sky-200'
                }`}
              >
                {formatBRL(pricing.unitPrice)} por cueca
              </span>
            </div>

            {pricing.savings > 0 && (
              <div className="text-right">
                <span className="inline-block rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-2 py-1 text-[10px] font-semibold text-emerald-200">
                  Economize {formatBRL(pricing.savings)}
                </span>
              </div>
            )}
          </div>

          <LiquidButton
            type="button"
            variant={
              justAdded
                ? 'glass'
                : saleMode === 'atacado'
                  ? 'champagne'
                  : 'primary'
            }
            className="w-full"
            onClick={handleAdd}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4 text-emerald-300" />
                <span>Adicionado à Sacola</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                <span>
                  Adicionar {selectedPack === 1 ? '1 Unidade' : `Kit ${selectedPack}`}
                </span>
              </>
            )}
          </LiquidButton>
        </div>
      </div>
    </LiquidSurface>
  )
}
