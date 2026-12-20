import React, { useEffect, useMemo, useState } from 'react'
import { CheckCircle2, Filter, SlidersHorizontal } from 'lucide-react'
import { CartDrawer } from './components/CartDrawer'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { KitBuilderSection } from './components/KitBuilderSection'
import { Navbar } from './components/Navbar'
import { OrderLookupModal } from './components/OrderLookupModal'
import { ProductCard } from './components/ProductCard'
import { ProductDetailModal } from './components/ProductDetailModal'
import { SizeGuideModal } from './components/SizeGuideModal'
import {
  LiquidBackdrop,
  LiquidGlassFilterDefs,
  LiquidSurface,
} from './components/ui/LiquidGlassUI'
import { WhatsAppFloatButton } from './components/WhatsAppFloatButton'
import { WholesaleSection } from './components/WholesaleSection'
import {
  calculatePackPricing,
  COLOR_IMAGE_MAP,
  isValidColor,
  isValidMaterial,
  isValidSize,
  KIT_PACKAGE_IMAGES,
  PACK_LABELS,
  PACK_SIZES,
  PRICE_BY_PACK,
  PRODUCTS,
} from './data/products'
import {
  CartItem,
  ColorName,
  MaterialType,
  PackSize,
  Product,
  ProductCategory,
  SaleMode,
  SizeOption,
} from './types/store'

const CATEGORIES: ProductCategory[] = ['Todos', 'Cotton', 'Microfibra', 'Pacotes Fechados']

function normalizeCartItems(raw: CartItem[]): CartItem[] {
  return raw.map((item) => {
    const validPack: PackSize = PACK_SIZES.includes(item.packSize) ? item.packSize : 3
    const validColor: ColorName = isValidColor(item.color) ? item.color : 'Preto'
    const validSize: SizeOption = isValidSize(item.size) ? item.size : 'M'
    const validMaterial: MaterialType = isValidMaterial(item.material)
      ? item.material
      : 'Cotton'
    const pricing = calculatePackPricing(validPack)
    const resolvedImage =
      validPack === 1 ? COLOR_IMAGE_MAP[validColor] : KIT_PACKAGE_IMAGES[validPack]

    return {
      ...item,
      material: validMaterial,
      packSize: validPack,
      color: validColor,
      size: validSize,
      productImage: resolvedImage,
      packPrice: pricing.packPrice,
      unitPrice: pricing.unitPrice,
    }
  })
}

export function App() {
  const [saleMode, setSaleMode] = useState<SaleMode>('varejo')
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('Todos')
  const [preferredPack, setPreferredPack] = useState<PackSize | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false)
  const [orderLookupOpen, setOrderLookupOpen] = useState(false)
  const [detailState, setDetailState] = useState<{ product: Product; packSize: PackSize } | null>(
    null
  )
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('mary-underwear-cart')
      return saved ? normalizeCartItems(JSON.parse(saved) as CartItem[]) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('mary-underwear-cart', JSON.stringify(cartItems))
    } catch {
      // ignore storage quota errors
    }
  }, [cartItems])

  const showToast = (msg: string) => {
    setToastMessage(msg)
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev))
    }, 2800)
  }

  const handleChangeSaleMode = (nextMode: SaleMode) => {
    setSaleMode(nextMode)
    setCartItems((prev) =>
      prev.map((item) => {
        const pricing = calculatePackPricing(item.packSize)
        return {
          ...item,
          saleMode: nextMode,
          packPrice: pricing.packPrice,
          unitPrice: pricing.unitPrice,
        }
      })
    )
    showToast(
      nextMode === 'atacado'
        ? 'Modo Atacado ativado — Pacotes fechados de 3, 6 e 12 unidades!'
        : `Modo Varejo ativado — Unidade ${PRICE_BY_PACK[1].formattedPackPrice} ou Pacotes de 3, 6 e 12!`
    )
  }

  const handleAddToCart = ({
    product,
    material,
    packSize,
    size,
    color,
    resolvedImage,
  }: {
    product: Product
    material: MaterialType
    packSize: PackSize
    size: SizeOption
    color: ColorName
    resolvedImage: string
  }) => {
    const pricing = calculatePackPricing(packSize)
    const cartKey = `${product.id}|${material}|${packSize}|${size}|${color}`

    setCartItems((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey)
      if (existing) {
        return prev.map((i) =>
          i.cartKey === cartKey
            ? {
                ...i,
                quantity: i.quantity + 1,
                packPrice: pricing.packPrice,
                unitPrice: pricing.unitPrice,
                saleMode,
              }
            : i
        )
      }
      return [
        ...prev,
        {
          cartKey,
          productId: product.id,
          productName: product.name,
          productImage: resolvedImage,
          material,
          packSize,
          saleMode,
          size,
          color,
          quantity: 1,
          packPrice: pricing.packPrice,
          unitPrice: pricing.unitPrice,
        },
      ]
    })

    showToast(
      `${PACK_LABELS[packSize].short} (${material} • ${color} • ${size}) adicionado à sacola!`
    )
  }

  const handleAddCustomKit = ({
    packSize,
    material,
    size,
    color,
    packPrice,
    unitPrice,
    summary,
    coverImage,
  }: {
    packSize: PackSize
    material: MaterialType
    size: SizeOption
    color: ColorName
    packPrice: number
    unitPrice: number
    summary: string
    coverImage: string
  }) => {
    const cartKey = `custom-kit|${material}|${packSize}|${size}|${color}|${summary}`
    setCartItems((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey)
      if (existing) {
        return prev.map((i) => (i.cartKey === cartKey ? { ...i, quantity: i.quantity + 1 } : i))
      }
      return [
        ...prev,
        {
          cartKey,
          productId: 'custom-kit',
          productName: `Pacote Personalizado (${packSize} ${packSize === 1 ? 'un' : 'uns'})`,
          productImage: coverImage,
          material,
          packSize,
          saleMode,
          size,
          color,
          quantity: 1,
          packPrice,
          unitPrice,
          customSummary: summary,
        },
      ]
    })
    showToast(`Pacote personalizado de ${packSize} cuecas (${material}) adicionado!`)
    setCartOpen(true)
  }

  const handleUpdateCartQty = (cartKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const handleUpdateCartItemVariant = (
    cartKey: string,
    updates: {
      material?: MaterialType
      color?: ColorName
      size?: SizeOption
      packSize?: PackSize
    }
  ) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.cartKey !== cartKey) return item
        const nextPack = updates.packSize ?? item.packSize
        const nextMaterial = updates.material ?? item.material
        const nextColor = updates.color ?? item.color
        const nextSize = updates.size ?? item.size
        const pricing = calculatePackPricing(nextPack)
        const nextImage =
          nextPack === 1 ? COLOR_IMAGE_MAP[nextColor] : KIT_PACKAGE_IMAGES[nextPack]

        return {
          ...item,
          material: nextMaterial,
          packSize: nextPack,
          color: nextColor,
          size: nextSize,
          productImage: nextImage,
          packPrice: pricing.packPrice,
          unitPrice: pricing.unitPrice,
        }
      })
    )
  }

  const handleRemoveCartItem = (cartKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey))
  }

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'Todos') return PRODUCTS
    if (activeCategory === 'Cotton') {
      return PRODUCTS.filter(
        (p) => p.defaultMaterial === 'Cotton' || p.allowMaterialSwitch
      )
    }
    if (activeCategory === 'Microfibra') {
      return PRODUCTS.filter(
        (p) => p.defaultMaterial === 'Microfibra' || p.allowMaterialSwitch
      )
    }
    return PRODUCTS.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  const totalPiecesInCart = useMemo(
    () => cartItems.reduce((acc, item) => acc + item.packSize * item.quantity, 0),
    [cartItems]
  )

  const handleQuickSelectPack = (pack: PackSize) => {
    setPreferredPack(pack)
    const el = document.getElementById('catalogo')
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="relative min-h-screen text-slate-100">
      <LiquidGlassFilterDefs />
      <LiquidBackdrop />

      <Navbar
        saleMode={saleMode}
        onChangeSaleMode={handleChangeSaleMode}
        cartPiecesCount={totalPiecesInCart}
        cartItemsCount={cartItems.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenSizeGuide={() => setSizeGuideOpen(true)}
        onOpenOrderLookup={() => setOrderLookupOpen(true)}
      />

      <main>
        <HeroSection
          saleMode={saleMode}
          activePackFilter={preferredPack}
          onSelectPackQuick={handleQuickSelectPack}
          onChangeSaleMode={handleChangeSaleMode}
        />

        {/* Catalog Section */}
        <section id="catalogo" className="scroll-mt-28 px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-sky-200 uppercase">
                  Modelos Reais Mary Underwear • Cotton &amp; Microfibra
                </p>
                <h2 className="font-display mt-1 text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
                  Escolha o Tecido, a Cor e o Pacote
                </h2>
              </div>

              {/* Filter Controls in Liquid Glass Pill Bar */}
              <LiquidSurface rounded="2xl" className="p-2.5 sm:px-4">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                    <Filter className="h-3.5 w-3.5 text-sky-200" />
                    <span className="hidden sm:inline">Filtrar:</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setActiveCategory(cat)}
                        className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                          activeCategory === cat
                            ? 'bg-white text-slate-950 shadow-sm'
                            : 'bg-white/6 text-slate-300 hover:bg-white/14 hover:text-white'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="hidden h-5 w-px bg-white/15 sm:block" />

                  {/* Global Pack Preset */}
                  <div className="flex items-center gap-1.5">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-amber-200" />
                    <span className="text-[11px] font-semibold text-slate-300">Ver em:</span>
                    {PACK_SIZES.map((pack) => (
                      <button
                        key={pack}
                        type="button"
                        onClick={() => setPreferredPack(preferredPack === pack ? null : pack)}
                        className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-bold transition-all ${
                          preferredPack === pack
                            ? saleMode === 'atacado'
                              ? 'bg-amber-200 text-slate-950'
                              : 'bg-sky-200 text-slate-950'
                            : 'bg-white/6 text-slate-300 hover:bg-white/14 hover:text-white'
                        }`}
                      >
                        {PACK_LABELS[pack].short}
                      </button>
                    ))}
                  </div>
                </div>
              </LiquidSurface>
            </div>

            {/* Product Grid */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  saleMode={saleMode}
                  preferredPack={preferredPack}
                  onAddToCart={handleAddToCart}
                  onOpenDetail={(prod, pack) =>
                    setDetailState({ product: prod, packSize: pack })
                  }
                />
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Custom Kit Builder */}
        <KitBuilderSection saleMode={saleMode} onAddCustomKit={handleAddCustomKit} />

        {/* Wholesale & Reseller Profit Simulator */}
        <WholesaleSection
          saleMode={saleMode}
          onActivateWholesale={() => handleChangeSaleMode('atacado')}
        />
      </main>

      <Footer onOpenOrderLookup={() => setOrderLookupOpen(true)} />

      {/* Floating WhatsApp Support Button */}
      <WhatsAppFloatButton hidden={cartOpen || Boolean(detailState) || orderLookupOpen} />

      {/* Modals & Cart Drawer */}
      <ProductDetailModal
        product={detailState?.product ?? null}
        initialPack={detailState?.packSize ?? 3}
        saleMode={saleMode}
        onClose={() => setDetailState(null)}
        onAddToCart={handleAddToCart}
      />

      <SizeGuideModal open={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />

      <OrderLookupModal
        open={orderLookupOpen}
        onClose={() => setOrderLookupOpen(false)}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        saleMode={saleMode}
        onUpdateQty={handleUpdateCartQty}
        onUpdateItemVariant={handleUpdateCartItemVariant}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCartItems([])}
      />

      {/* Floating Liquid Glass Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 left-4 z-50 flex justify-center sm:right-auto">
          <LiquidSurface variant="strong" rounded="full" className="px-4 py-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-white">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
              <span>{toastMessage}</span>
            </div>
          </LiquidSurface>
        </div>
      )}
    </div>
  )
}

export default App
