import React from 'react'
import { MessageCircle } from 'lucide-react'
import { buildWhatsAppSupportUrl, WHATSAPP_DISPLAY } from '../utils/whatsapp'

interface WhatsAppFloatButtonProps {
  hidden?: boolean
}

export const WhatsAppFloatButton: React.FC<WhatsAppFloatButtonProps> = ({ hidden = false }) => {
  if (hidden) return null

  return (
    <div className="fixed right-4 bottom-5 z-40 sm:right-6 sm:bottom-6">
      <a
        href={buildWhatsAppSupportUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Falar com Mary Underwear no WhatsApp ${WHATSAPP_DISPLAY}`}
        className="lg-pill-btn group inline-flex items-center gap-2.5 rounded-full border border-emerald-300/60 bg-gradient-to-br from-emerald-500/95 via-emerald-400/95 to-green-400/95 px-4 py-3 text-slate-950 shadow-[0_16px_38px_-8px_rgba(16,185,129,0.65),inset_0_1px_0_rgba(255,255,255,0.65)] transition-all hover:-translate-y-0.5 hover:brightness-105"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-950/15">
          <MessageCircle className="h-4.5 w-4.5 text-slate-950" />
        </span>
        <span className="pr-1 text-left leading-tight">
          <span className="block text-xs font-extrabold tracking-tight">Dúvidas? WhatsApp</span>
          <span className="block text-[10px] font-semibold text-slate-900/85">
            {WHATSAPP_DISPLAY}
          </span>
        </span>
      </a>
    </div>
  )
}
