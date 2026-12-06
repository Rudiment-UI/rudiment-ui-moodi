import type { ColorTheme } from './types'

export const COLOR_KEY = 'mt-color-theme'

/** Applies the theme to <html>: light = no data-theme, dark = "dark", system = "auto". */
export function applyTheme(theme: ColorTheme) {
  const root = document.documentElement
  if (theme === 'light') root.removeAttribute('data-theme')
  else root.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'auto')
  try {
    localStorage.setItem(COLOR_KEY, theme)
  } catch {}
}

export function readStoredTheme(): ColorTheme {
  try {
    const c = localStorage.getItem(COLOR_KEY)
    if (c === 'light' || c === 'dark' || c === 'system') return c
  } catch {}
  return 'light'
}

/** Runs before first paint so a stored theme never flashes. Light (the design) is the default. */
export const themeBootScript = `(function(){try{var c=localStorage.getItem('${COLOR_KEY}'),r=document.documentElement;if(c==='dark')r.setAttribute('data-theme','dark');else if(c==='system')r.setAttribute('data-theme','auto')}catch(e){}})()`
