'use client'
// Minimal stand-in for the clinic site's SEO component: these pages are
// client-only and never indexed (robots noindex is set by their Next.js
// layout), so only the tab title matters.
import { useEffect } from 'react'

export default function SEO({ title }) {
  useEffect(() => {
    if (title) document.title = title
  }, [title])
  return null
}
