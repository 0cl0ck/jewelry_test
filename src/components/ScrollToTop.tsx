import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/* Reset scroll to the top on every route change (SPA default keeps it). */
export default function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}
