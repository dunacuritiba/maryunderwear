import React, { useCallback, useRef } from 'react'
import LiquidGlass from 'liquid-glass-react'

/**
 * Hidden global SVG refraction kernel for optical Liquid Glass edge distortion
 */
export const LiquidGlassFilterDefs: React.FC = () => (
  <svg
    aria-hidden="true"
    className="pointer-events-none fixed h-0 w-0 opacity-0"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <filter id="mary-liquid-refract" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.012 0.018"
          numOctaves="2"
          seed="7"
          result="noise"
        />
        <feGaussianBlur in="noise" stdDeviation="2.5" result="smoothNoise" />
        <feDisplacementMap
          in="SourceGraphic"
          in2="smoothNoise"
          scale="8"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </defs>
  </svg>
)

/**
 * Ambient moving refractive backdrop orbs so Liquid Glass surfaces genuinely refract depth
 */
export const LiquidBackdrop: React.FC = () => (
  <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
    <div className="animate-orb-slow absolute -top-28 left-[8%] h-[420px] w-[420px] rounded-full bg-sky-400/20 blur-[120px]" />
    <div className="animate-orb-alt absolute top-[18%] right-[6%] h-[380px] w-[380px] rounded-full bg-amber-200/15 blur-[130px]" />
    <div className="animate-orb-slow absolute bottom-[-8%] left-[32%] h-[460px] w-[460px] rounded-full bg-indigo-500/18 blur-[140px]" />
    <div
      className="absolute inset-0 opacity-[0.03]"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
        backgroundSize: '64px 64px',
      }}
    />
  </div>
)

interface LiquidSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'strong' | 'champagne'
  interactive?: boolean
  rounded?: 'xl' | '2xl' | '3xl' | 'full'
  innerClassName?: string
  children: React.ReactNode
}

const roundedMap = {
  xl: 'rounded-xl',
  '2xl': 'rounded-2xl',
  '3xl': 'rounded-[28px]',
  full: 'rounded-full',
}

/**
 * Optical Liquid Glass container with Fresnel specular border and cursor-reactive light caustics
 */
export const LiquidSurface: React.FC<LiquidSurfaceProps> = ({
  variant = 'default',
  interactive = false,
  rounded = '3xl',
  className = '',
  innerClassName = '',
  children,
  onMouseMove,
  ...rest
}) => {
  const ref = useRef<HTMLDivElement>(null)

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = ref.current
      if (el) {
        const rect = el.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        el.style.setProperty('--mx', `${x}px`)
        el.style.setProperty('--my', `${y}px`)
      }
      onMouseMove?.(e)
    },
    [onMouseMove]
  )

  const variantClass =
    variant === 'strong'
      ? 'lg-surface lg-surface-strong'
      : variant === 'champagne'
        ? 'lg-surface lg-surface-champagne'
        : 'lg-surface'

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`${variantClass} lg-caustic ${interactive ? 'lg-interactive' : ''} ${roundedMap[rounded]} ${className}`}
      {...rest}
    >
      <div className={`relative z-10 h-full w-full ${innerClassName}`}>{children}</div>
    </div>
  )
}

interface LiquidButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'glass' | 'champagne' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

export const LiquidButton: React.FC<LiquidButtonProps> = ({
  variant = 'glass',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const sizeClasses = {
    sm: 'px-3.5 py-2 text-xs gap-1.5',
    md: 'px-5 py-2.5 text-sm gap-2',
    lg: 'px-7 py-3.5 text-sm sm:text-base gap-2.5',
  }[size]

  const variantClasses = {
    primary:
      'bg-gradient-to-br from-white/95 via-sky-100/90 to-slate-200/90 text-slate-950 font-semibold border border-white/80 shadow-[0_12px_32px_-8px_rgba(186,230,253,0.55),inset_0_1px_0_rgba(255,255,255,1)] hover:brightness-105 hover:-translate-y-0.5',
    glass:
      'bg-white/[0.11] text-white font-medium border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_12px_28px_-12px_rgba(0,0,0,0.65)] hover:bg-white/[0.18] hover:border-white/40 hover:-translate-y-0.5',
    champagne:
      'bg-gradient-to-br from-amber-200/90 via-amber-100/85 to-yellow-200/80 text-slate-950 font-semibold border border-amber-100/80 shadow-[0_14px_34px_-10px_rgba(246,224,181,0.5),inset_0_1px_0_rgba(255,255,255,0.9)] hover:brightness-105 hover:-translate-y-0.5',
    ghost:
      'bg-transparent text-slate-200 border border-transparent hover:bg-white/10 hover:text-white',
  }[variant]

  return (
    <button
      className={`lg-pill-btn inline-flex cursor-pointer items-center justify-center rounded-full tracking-tight disabled:cursor-not-allowed disabled:opacity-45 ${sizeClasses} ${variantClasses} ${className}`}
      {...props}
    >
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  )
}

interface LiquidLensPillProps {
  children: React.ReactNode
  onClick?: () => void
  className?: string
  cornerRadius?: number
  padding?: string
}

/**
 * Powered directly by `liquid-glass-react` for authentic real-time SVG displacement
 * and chromatic aberration refraction lenses in hero callouts & interactive pills.
 */
export const LiquidLensPill: React.FC<LiquidLensPillProps> = ({
  children,
  onClick,
  className = '',
  cornerRadius = 999,
  padding = '10px 18px',
}) => {
  return (
    <div
      className={`relative inline-block h-10 w-[274px] shrink-0 align-middle ${className}`}
    >
      <LiquidGlass
        displacementScale={44}
        blurAmount={0.08}
        saturation={150}
        aberrationIntensity={1.6}
        elasticity={0.18}
        cornerRadius={cornerRadius}
        padding={padding}
        onClick={onClick}
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
        }}
      >
        <div className="flex items-center gap-2 whitespace-nowrap text-white">{children}</div>
      </LiquidGlass>
    </div>
  )
}
