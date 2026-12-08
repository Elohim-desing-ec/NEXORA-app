const BASE = import.meta.env.BASE_URL
/** PNG del ave sin fondo (public/logo-blanco.png y public/logo-negro.png). */
export const LOGO_BLANCO = `${BASE}logo-blanco.png`
export const LOGO_NEGRO = `${BASE}logo-negro.png`

/** Isotipo: ave en PNG transparente + wordmark NEXORA en Syncopate (blanco en oscuro, negro en claro).
 *  tono 'auto' = blanca en modo oscuro y negra en modo claro; 'negro'/'blanco' la fijan (p. ej. sobre fondo claro fijo). */
export function Logo({ size = 32, texto = true, tono = 'auto' }: { size?: number; texto?: boolean; tono?: 'auto' | 'negro' | 'blanco' }) {
  const img = (src: string, clase?: string) => <img src={src} width={size} height={size} alt="" aria-hidden draggable={false} className={`select-none ${clase ?? ''}`} />
  return (
    <div className="flex items-center gap-2.5">
      {tono === 'auto' ? <>{img(LOGO_NEGRO, 'dark:hidden')}{img(LOGO_BLANCO, 'hidden dark:block')}</> : img(tono === 'negro' ? LOGO_NEGRO : LOGO_BLANCO)}
      {texto && <div className="leading-none"><div className={`font-marca text-base font-bold tracking-[.3em] ${tono === 'auto' ? 'text-black dark:text-white' : tono === 'negro' ? 'text-black' : 'text-white'}`}>NEXORA</div><div className="mt-0.5 text-[9px] uppercase tracking-[.18em] text-muted">Intelligent Operations</div></div>}
    </div>
  )
}
