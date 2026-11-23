import { useState, type ReactNode } from 'react'
import { BrandMark } from '../../BrandMark'
import { MenuIcon } from '../../icons/MenuIcon'
import type { Picture } from '../../../types/image'
import { NavMenu } from '../NavMenu/NavMenu'
import * as S from './Header.styled'

interface HeaderProps {
  picture: Picture
  alt: string
  focus?: string
  heading: string
  eyebrow?: ReactNode
  eyebrowStyle?: 'italic' | 'normal'
}

/** Full-bleed page banner: arched brand mark, explore toggle, and a centered heading over a per-page photo. */
export function Header({ picture, alt, focus, heading, eyebrow, eyebrowStyle = 'italic' }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <S.Banner>
      <S.BannerImage picture={picture} alt={alt} $focus={focus} loading="eager" sizes="100vw" />
      <S.BrandWrap>
        <BrandMark />
      </S.BrandWrap>
      <S.TopBar>
        <S.MenuAnchor>
          {menuOpen ? (
            <NavMenu onClose={() => setMenuOpen(false)} />
          ) : (
            <S.ExploreButton type="button" onClick={() => setMenuOpen(true)} aria-label="Open menu">
              <MenuIcon />
              <S.ExploreLabel>Explore</S.ExploreLabel>
            </S.ExploreButton>
          )}
        </S.MenuAnchor>
      </S.TopBar>
      <S.Heading>{heading}</S.Heading>
      {eyebrow && <S.Eyebrow $fontStyle={eyebrowStyle}>{eyebrow}</S.Eyebrow>}
    </S.Banner>
  )
}
