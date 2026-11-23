import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Footer } from './Footer/Footer'
import { ScrollToTop } from './ScrollToTop/ScrollToTop'

// Footer is identical on every route; each page renders its own Header with page-specific content.
export function SiteLayout() {
  const { pathname } = useLocation()

  // Client-side navigation keeps the old scroll position by default, so start every new page at the top.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <Outlet />
      <Footer />
      <ScrollToTop />
    </>
  )
}
