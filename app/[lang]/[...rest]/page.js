import { notFound } from 'next/navigation'

export const metadata = { title: '404' }

// Any address that is not a page shows app/[lang]/not-found.js
export default function Unknown() {
  notFound()
}
