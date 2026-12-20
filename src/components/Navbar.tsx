import React from 'react'
import { Building2, Search, ShoppingBag, Sparkles, User } from 'lucide-react'
import { PRICE_BY_PACK } from '../data/products'
import { SaleMode } from '../types/store'
import { LiquidSurface } from './ui/LiquidGlassUI'

interface NavbarProps {
  saleMode: SaleMode
  onChangeSaleMode: (mode: SaleMode) => void
  cartPiecesCount: number
  cartItemsCount: number
  onOpenCart: () => void
  onOpenSizeGuide: () => void
  onOpenOrderLookup: () => void
}

export const Navbar: React.FC<NavbarProps> = ({
  saleMode,
  onChangeSaleMode,
  cartPiecesCount,
  cartItemsCount,
  onOpenCart,
  onOpenSizeGuide,
  onOpenOrderLookup,
}) => {
  return (
    <header className="sticky top-0 z-40 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <LiquidSurface
          variant="strong"
          rounded="full"
          className="px-4 py-2.5 sm:px-6 sm:py-3"
        >
          <div className="flex items-center justify-between gap-3">
            {/* Brand */}
            <a href="#topo" className="group flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-gradient-to-br from-white/25 via-sky-200/15 to-amber-200/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] transition-transform duration-300 group-hover:scale-105">
                <span className="font-display text-lg font-bold tracking-tight text-white">
                  M
                </span>
              </div>
              <span className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                Mary Underwear
              </span>
            </a>

            {/* Desktop Nav Links */}
            <nav className="hidden items-center gap-5 text-sm font-medium text-slate-200/85 lg:flex">
              <a href="#catalogo" className="transition-colors hover:text-white">
                Catálogo
              </a>
              <a href="#monte-seu-kit" className="transition-colors hover:text-white">
                Montar Pacote
              </a>
              <a href="#atacado" className="transition-colors hover:text-white">
                Atacado
              </a>
              <button
                type="button"
                onClick={onOpenSizeGuide}
                className="cursor-pointer transition-colors hover:text-white"
              >
                Medidas
              </button>
              <button
                type="button"
                onClick={onOpenOrderLookup}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/6 px-3 py-1 text-xs font-semibold text-sky-200 transition-colors hover:bg-white/14 hover:text-white"
              >
                <Search className="h-3.5 w-3.5" />
                <span>Buscar Pedido</span>
              </button>
            </nav>

            {/* Right Controls: Varejo/Atacado Toggle + Cart */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              {/* Varejo / Atacado Liquid Switch */}
              <div
                role="tablist"
                aria-label="Modalidade de compra"
                className="flex items-center rounded-full border border-white/20 bg-slate-950/45 p-1 shadow-[inset_0_1px_4px_rgba(0,0,0,0.5)]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={saleMode === 'varejo'}
                  onClick={() => onChangeSaleMode('varejo')}
                  className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-300 sm:px-3.5 ${
                    saleMode === 'varejo'
                      ? 'bg-gradient-to-br from-white/95 to-sky-100/90 text-slate-950 shadow-[0_6px_18px_-4px_rgba(186,230,253,0.7)]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <User className="h-3.5 w-3.5" />
                  <span>Varejo</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={saleMode === 'atacado'}
                  onClick={() => onChangeSaleMode('atacado')}
                  className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-300 sm:px-3.5 ${
                    saleMode === 'atacado'
                      ? 'bg-gradient-to-br from-amber-200/95 to-yellow-100/90 text-slate-950 shadow-[0_6px_18px_-4px_rgba(246,224,181,0.7)]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Building2 className="h-3.5 w-3.5" />
                  <span>Atacado</span>
                </button>
              </div>

              {/* Cart Trigger */}
              <button
                type="button"
                onClick={onOpenCart}
                aria-label="Abrir sacola de compras"
                className="lg-pill-btn relative flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/12 px-3.5 py-2 text-xs font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] hover:bg-white/20 sm:px-4"
              >
                <ShoppingBag className="h-4 w-4 text-sky-200" />
                <span className="hidden sm:inline">Sacola</span>
                {cartPiecesCount > 0 ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-sky-300/95 px-2 py-0.5 text-[11px] font-bold text-slate-950">
                    {cartPiecesCount} {cartPiecesCount === 1 ? 'pç' : 'pçs'}
                  </span>
                ) : (
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-[11px] text-slate-200">
                    {cartItemsCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </LiquidSurface>

        {/* Sub-ribbon contextual mode indicator */}
        <div className="mt-2 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-slate-950/55 px-4 py-1 text-[11px] font-medium text-slate-300 backdrop-blur-md">
            <Sparkles
              className={`h-3 w-3 ${saleMode === 'atacado' ? 'text-amber-300' : 'text-sky-300'}`}
            />
            {saleMode === 'varejo' ? (
              <span>
                <strong className="text-white">Tabela Oficial:</strong> Unidade{' '}
                <strong className="text-sky-200">{PRICE_BY_PACK[1].formattedPackPrice}</strong> •
                Kit 3{' '}
                <strong className="text-sky-200">{PRICE_BY_PACK[3].formattedPackPrice}</strong> •
                Kit 6{' '}
                <strong className="text-sky-200">{PRICE_BY_PACK[6].formattedPackPrice}</strong> •
                Kit 12{' '}
                <strong className="text-sky-200">{PRICE_BY_PACK[12].formattedPackPrice}</strong>
              </span>
            ) : (
              <span>
                <strong className="text-amber-200">Modo Atacado:</strong> Pacotes fechados de 3, 6 e
                12 unidades • Kit 12 por{' '}
                <strong className="text-amber-200">
                  {PRICE_BY_PACK[12].formattedPackPrice} ({PRICE_BY_PACK[12].formattedUnitPrice}/un)
                </strong>{' '}
                • Plus Size sob encomenda
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
