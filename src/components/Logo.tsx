interface LogoProps {
  className?: string
}

/**
 * Custom mark for Prime Auto: a stylised "P" tucked inside a wrench-head
 * silhouette. Built as inline SVG so it stays crisp at any size and needs
 * no external image request.
 */
export default function Logo({ className = 'h-9 w-9' }: LogoProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="1" y="1" width="46" height="46" rx="10" fill="#0A2A43" stroke="#14B8A6" strokeWidth="1.5" />
      <path
        d="M14 34V14h9.5c3.6 0 6.5 2.6 6.5 6.2s-2.9 6.2-6.5 6.2H18v7.6"
        stroke="#14B8A6"
        strokeWidth="3.2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="23.3" cy="20.2" r="2.4" fill="#2DD4BF" />
    </svg>
  )
}
