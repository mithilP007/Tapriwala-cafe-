export function TeaLeafMark({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      className={className}
      viewBox="0 0 36 22"
      fill="none"
      aria-hidden="true"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path
        d="M3 18C9 7 20 2 33 4C30 14 20 20 8 19C6 18.8 4.4 18.4 3 18Z"
        fill="currentColor"
        fillOpacity="0.88"
      />
      <path
        d="M4 17.5C12.5 13 21.5 9.2 31 5.2"
        stroke="#FFF5E9"
        strokeOpacity="0.65"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function BotanicalCornerLeaves({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 90" fill="none" aria-hidden="true">
      <path
        d="M14 74C22 44 48 20 86 14C78 44 52 68 14 74Z"
        fill="#6D8441"
        fillOpacity="0.22"
      />
      <path
        d="M18 72C40 50 61 32 82 18"
        stroke="#4C2912"
        strokeOpacity="0.16"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M52 78C64 56 84 42 110 40C102 62 82 78 52 78Z"
        fill="#E9AA16"
        fillOpacity="0.2"
      />
    </svg>
  )
}

export function OrganicWaveDivider({ flip = false, fill = '#FFF5E9' }: { flip?: boolean; fill?: string }) {
  return (
    <div className={flip ? 'organic-wave organic-wave-flip' : 'organic-wave'} aria-hidden="true">
      <svg viewBox="0 0 1440 70" preserveAspectRatio="none">
        <path
          d="M0,28 C240,68 480,0 720,28 C960,56 1200,10 1440,34 L1440,70 L0,70 Z"
          fill={fill}
        />
      </svg>
    </div>
  )
}
