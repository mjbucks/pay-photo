import { PhotoGrid, type PhotoGridBlock } from '../../components/PhotoGrid/PhotoGrid'
import { portraitGalleryImages } from '../../content/images/portraits'
import * as S from './GallerySection.styled'

const fourAcross: PhotoGridBlock = { columns: [1, 1, 1, 1], areas: ['a b c d'], aspectRatio: 594 / 223 }
const threeAcross: PhotoGridBlock = { columns: [1, 1, 1], areas: ['a b c'], aspectRatio: 594 / 262 }
const fiveAcross: PhotoGridBlock = { columns: [1, 1, 1, 1, 1], areas: ['a b c d e'], aspectRatio: 594 / 161 }
const wideCenter: PhotoGridBlock = { columns: [138, 309, 138], areas: ['a b c'], aspectRatio: 594 / 219 }

// Each block is one band of the mockup grid, top to bottom, measured on a 594-wide content area.
const layout: PhotoGridBlock[] = [
  fourAcross,
  fourAcross,
  threeAcross,
  fourAcross,
  fiveAcross,
  wideCenter,
  fourAcross,
  wideCenter,
  threeAcross,
  fiveAcross,
]

/** "let's celebrate you": the portrait photo grid, bands of tiles on an even gutter. */
export function GallerySection() {
  return (
    <S.Section>
      <S.Heading>let’s celebrate you</S.Heading>
      <PhotoGrid layout={layout} images={portraitGalleryImages} />
    </S.Section>
  )
}
