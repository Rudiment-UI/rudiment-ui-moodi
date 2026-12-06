import { RudiBrand } from 'rudiment-ui'

/** The Figma logo mark: a rounded blue tile with a face (40×40). */
export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M0 20C0 10.57 0 5.86 2.93 2.93 5.86 0 10.57 0 20 0s14.14 0 17.07 2.93C40 5.86 40 10.57 40 20s0 14.14-2.93 17.07C34.14 40 29.43 40 20 40S5.86 40 2.93 37.07C0 34.14 0 29.43 0 20Z"
        fill="#4865DB"
      />
      <path
        d="M24 26c.55 0 1.01.45.9.99a5 5 0 0 1-9.8 0c-.11-.54.35-.99.9-.99h8Z"
        fill="#fff"
      />
      <path
        d="M26.1 17.78c-.53.14-.86.7-.59 1.18a4 4 0 1 0 .63-4.75c-.39.39-.22 1.02.26 1.29l.51.3c.77.44.62 1.6-.24 1.83l-.57.15Z"
        fill="#fff"
      />
      <path
        d="M13.9 17.78c.53.14.86.7.59 1.18a4 4 0 1 1-.63-4.75c.39.39.22 1.02-.26 1.29l-.51.3c-.77.44-.62 1.6.24 1.83l.57.15Z"
        fill="#fff"
      />
    </svg>
  )
}

/** Logo lockup: Rudiment's brand component with the Figma mark; wordmark type set via tokens. */
export function Logo({ href, className = '' }: { href?: string; className?: string }) {
  return <RudiBrand name="Mood tracker" href={href} mark={<LogoMark />} className={className} />
}
