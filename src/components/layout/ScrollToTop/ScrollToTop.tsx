import { useEffect, useState } from 'react'
import { ArrowRightIcon } from '../../icons/ArrowRightIcon'
import * as S from './ScrollToTop.styled'

/** Floating back-to-top button, shown once the visitor has scrolled past the first screen. */
export function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <S.Button
      type="button"
      $visible={visible}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
    >
      <ArrowRightIcon />
    </S.Button>
  )
}
