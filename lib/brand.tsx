/** Rudiment UI brand values, matching rudiment-ui.netlify.app (favicon + social card). */
export const BRAND = {
  ink: '#141414',
  paper: '#F5F5F5',
  point: '#E5322D',
  night: '#0E0E0E',
  siteUrl: 'https://rudi-ui-moodi.netlify.app',
  title: 'Mood tracker · Built with Rudiment UI',
  description:
    'A mood and sleep tracker built from the rudiments: accessible Rudiment UI components on React Aria, Next.js, Netlify Identity and Netlify Database.',
} as const

/** The Rudiment "R." mark: bar, arc and red point on a rounded tile (32×32 viewBox). */
export function RudimentMark({ size, inverted = false }: { size: number; inverted?: boolean }) {
  const tile = inverted ? BRAND.paper : BRAND.ink
  const glyph = inverted ? BRAND.ink : BRAND.paper
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
      <rect width="32" height="32" rx="8" fill={tile} />
      <path d="M9 9h4v14H9zM13 9h4a6 6 0 0 1 6 6h-4a2 2 0 0 0-2-2h-4z" fill={glyph} />
      <circle cx="20.5" cy="20.5" r="2.5" fill={BRAND.point} />
    </svg>
  )
}
