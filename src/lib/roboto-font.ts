import { Roboto } from 'next/font/google'

/** Self-hosted Roboto (replaces local Euclid Circular A). Use `font-roboto` + Tailwind `font-*` weights. */
export const fontRoboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
  style: ['normal', 'italic'],
  variable: '--font-roboto',
})
