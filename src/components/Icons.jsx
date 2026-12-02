const base = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

export const BagIcon = (p) => (
  <svg {...base} {...p}><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
)
export const PlusIcon = (p) => <svg {...base} {...p}><path d="M12 5v14M5 12h14" /></svg>
export const MinusIcon = (p) => <svg {...base} {...p}><path d="M5 12h14" /></svg>
export const CloseIcon = (p) => <svg {...base} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>
export const SearchIcon = (p) => <svg {...base} {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
export const ArrowIcon = (p) => <svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
export const PhoneIcon = (p) => (
  <svg {...base} {...p}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
)
export const PinIcon = (p) => <svg {...base} {...p}><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
export const ClockIcon = (p) => <svg {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
export const StarIcon = (p) => (
  <svg {...base} fill="currentColor" stroke="none" {...p}><path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8L12 3Z" /></svg>
)
export const InstagramIcon = (p) => (
  <svg {...base} {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>
)
export const WhatsAppIcon = (p) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z" />
  </svg>
)
export const FlameIcon = (p) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 2s5 4.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 1-3.5S9 11 11 11c0-4 1-9 1-9Z" />
  </svg>
)

export function DietMark({ type, size = 16 }) {
  const color = type === 'veg' ? '#3fa14a' : type === 'egg' ? '#e0a21b' : '#c8341f'
  const label = type === 'veg' ? 'Vegetarian' : type === 'egg' ? 'Contains egg' : 'Non-vegetarian'
  return (
    <span className="diet-mark" style={{ width: size, height: size, borderColor: color }} title={label} aria-label={label} role="img">
      {type === 'nonveg' ? (
        <svg viewBox="0 0 10 10" width={size * 0.55} height={size * 0.55}><path d="M5 1 9.2 8.6H.8Z" fill={color} /></svg>
      ) : (
        <span style={{ background: color }} />
      )}
    </span>
  )
}

export function LogoMark({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="lg-copper" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#e9a35a" />
          <stop offset="1" stopColor="#9c4a1e" />
        </linearGradient>
      </defs>
      <path d="M12 30h40c0 12-9 22-20 22S12 42 12 30Z" fill="url(#lg-copper)" />
      <rect x="10" y="26" width="44" height="5" rx="2.5" fill="#e8be62" />
      <path d="M23 26c0-6.5 4-10 9-10s9 3.5 9 10" fill="#d98a43" />
      <circle cx="32" cy="14" r="3.2" fill="#e8be62" />
      <path className="logo-steam" d="M22 12c-2-3 2-4 0-8M42 12c-2-3 2-4 0-8" stroke="#f6ead7" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  )
}
