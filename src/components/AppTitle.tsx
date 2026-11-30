// The brand font (Zain) is self-hosted via @fontsource so the logo renders
// identically on web, Android and iOS. Sizes + tracking are tuned so both
// lines have the same visual width in Zain ExtraBold.
export function AppTitle({ className = '' }: { className?: string }) {
  return (
    <h1 className={`font-brand inline-block leading-none font-extrabold ${className}`}>
      <span className="-my-[0.3em] block bg-gradient-to-br from-white via-emerald-200 to-emerald-400 bg-clip-text py-[0.3em] text-[2.5rem] leading-none text-transparent drop-shadow-[0_0_10px_rgba(16,185,129,0.2)]">
        قَضَاء
      </span>
      <span className="-me-[0.1em] block text-[1.875rem] leading-none tracking-[0.1em] text-white">
        Qadaa
      </span>
    </h1>
  )
}
