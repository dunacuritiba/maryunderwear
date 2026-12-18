import React from 'react'
import { MessageCircle, Search } from 'lucide-react'
import { buildWhatsAppSupportUrl, WHATSAPP_DISPLAY } from '../utils/whatsapp'
import { LiquidSurface } from './ui/LiquidGlassUI'

interface FooterProps {
  onOpenOrderLookup: () => void
}

export const Footer: React.FC<FooterProps> = ({ onOpenOrderLookup }) => {
  return (
    <footer className="px-4 pt-8 pb-24 sm:px-6 lg:px-8 lg:pb-14">
      <div className="mx-auto max-w-7xl">
        <LiquidSurface variant="default" rounded="3xl" className="p-6 sm:p-10">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/12">
                  <span className="font-display text-lg font-bold text-white">M</span>
                </div>
                <span className="font-display text-2xl font-semibold tracking-tight text-white">
                  Mary Underwear
                </span>
              </div>
              <p className="mt-4 max-w-sm text-xs leading-relaxed text-slate-300">
                Cuecas Boxer Basic em <strong>Cotton</strong> e <strong>Microfibra</strong> nas cores
                Branco, Preto e Azul Escuro, nos tamanhos P, M, G e GG (Plus Size sob encomenda).
                Enviadas dobradas em <strong>pacotes fechados</strong> (sem caixa) no varejo e
                atacado.
              </p>

              <button
                type="button"
                onClick={onOpenOrderLookup}
                className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/8 px-3.5 py-1.5 text-xs font-semibold text-sky-200 transition-colors hover:bg-white/16 hover:text-white"
              >
                <Search className="h-3.5 w-3.5" />
                <span>Consultar Pedido pelo Número</span>
              </button>
            </div>

            <div className="space-y-2.5 text-xs md:col-span-3">
              <h4 className="font-bold tracking-wider text-white uppercase">Tabela Oficial</h4>
              <ul className="space-y-2 text-slate-300">
                <li>
                  <a href="#catalogo" className="hover:text-white">
                    Unidade Avulsa — R$ 16,90
                  </a>
                </li>
                <li>
                  <a href="#catalogo" className="hover:text-white">
                    Kit 3 (Pacote Fechado) — R$ 49,90
                  </a>
                </li>
                <li>
                  <a href="#catalogo" className="hover:text-white">
                    Kit 6 (Pacote Fechado) — R$ 89,90
                  </a>
                </li>
                <li>
                  <a href="#catalogo" className="hover:text-white">
                    Kit 12 (Pacote Fechado) — R$ 169,90
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3 text-xs md:col-span-4">
              <h4 className="font-bold tracking-wider text-white uppercase">
                Atendimento &amp; Pedidos
              </h4>
              <p className="leading-relaxed text-slate-300">
                Tire dúvidas sobre tecidos, cores, tamanhos, Plus Size sob encomenda ou compras no
                atacado diretamente pelo nosso WhatsApp oficial:
              </p>
              <a
                href={buildWhatsAppSupportUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-4 py-2 text-xs font-bold text-emerald-200 transition-colors hover:bg-emerald-500/25 hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/12 pt-5 text-[11px] text-slate-400 sm:flex-row">
            <p>© {new Date().getFullYear()} Mary Underwear. Todos os direitos reservados.</p>
            <p>Varejo &amp; Atacado • Atendimento via WhatsApp {WHATSAPP_DISPLAY}</p>
          </div>
        </LiquidSurface>
      </div>
    </footer>
  )
}
