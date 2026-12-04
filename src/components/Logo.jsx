export function LogoMark({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 34 34" fill="none" aria-hidden="true">
      <polygon points="2,5 9,5 17,22 25,5 32,5 17,30" fill="#bb9a9d" />
    </svg>
  )
}

export default function Brand({ theme = 'dark', className = '' }) {
  return (
    <span className={`brand ${theme === 'light' ? 'brand--light' : ''} ${className}`}>
      <LogoMark className="brand__mark" />
      <span className="brand__text">
        <span className="brand__name">ERIXA</span>
        <span className="brand__sub">Technologies</span>
      </span>
    </span>
  )
}
