export default function Logo({ size = 46 }) {
  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="ABZ logo">
      <g fill="none" stroke="var(--gold)" strokeWidth="1.8">
        <rect x="13" y="13" width="38" height="38" />
        <rect x="13" y="13" width="38" height="38" transform="rotate(45 32 32)" />
      </g>
      <circle cx="32" cy="32" r="17" fill="var(--bg)" />
      <text x="32" y="37" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontSize="15" fontWeight="700" fill="var(--text)">ABZ</text>
    </svg>
  )
}
