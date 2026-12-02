/**
 * Kaushik AI Labs — "Designed & Developed by" credit for client websites.
 * Source: Kaushik AI Labs brand kit (kaushik-credit.tsx).
 */

const AGENCY_URL = 'https://www.kaushikailabs.com'

export function KaushikCredit({ clientDomain = 'client-site', theme = 'dark', className }) {
  const href = `${AGENCY_URL}/?utm_source=${encodeURIComponent(clientDomain)}&utm_medium=footer-credit&utm_campaign=client-sites`
  const muted = theme === 'dark' ? 'rgba(255,255,255,0.6)' : 'rgba(21,15,51,0.6)'
  const strong = theme === 'dark' ? '#ffffff' : '#150f33'

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      aria-label="Designed and developed by Kaushik AI Labs (opens in a new tab)"
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        fontSize: 12.5,
        lineHeight: 1,
        color: muted,
        textDecoration: 'none',
        whiteSpace: 'nowrap',
      }}
    >
      <span>Designed &amp; Developed by</span>
      <svg viewBox="0 0 40 40" width={18} height={18} fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
        <path
          d="M13 3h14c5.5 0 10 4.5 10 10v10c0 5.5-4.5 10-10 10H17l-8.5 5.5V33.2C5.4 31.5 3 27.7 3 23V13C3 7.5 7.5 3 13 3Z"
          fill="#f7c948"
        />
        <path
          d="M13.5 10.5v19M14.5 21.5l9.5-9.5M16.5 20.5 26.5 29.5"
          stroke="#150f33"
          strokeWidth="4.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="27.5" cy="10.5" r="3.4" fill="#8b5cf6" stroke="#f7c948" strokeWidth="1.6" />
      </svg>
      <span style={{ color: strong, fontWeight: 600 }}>Kaushik AI Labs</span>
    </a>
  )
}
