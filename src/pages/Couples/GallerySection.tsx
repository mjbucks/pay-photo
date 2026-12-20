import { PhotoGrid, type PhotoGridBlock } from '../../components/PhotoGrid/PhotoGrid'
import { coupleGalleryImages } from '../../content/images/couples'
import * as S from '../../components/GallerySection.styled'

const threeAcross: PhotoGridBlock = { columns: [1, 1, 1], areas: ['a b c'], aspectRatio: 385 / 164 }

// Each block is one band of the mockup grid, top to bottom, measured on a 385-wide content area.
const layout: PhotoGridBlock[] = [
  threeAcross,
  { columns: [1, 2], areas: ['a b'], aspectRatio: 385 / 164 },
  { columns: [2, 1], areas: ['a b'], aspectRatio: 385 / 164 },
  threeAcross,
  { columns: [1, 1], areas: ['a b'], aspectRatio: 385 / 114 },
  threeAcross,
  { columns: [240, 142], areas: ['a b', 'a c'], aspectRatio: 385 / 162 },
]

/** "you got all my love": the couples photo grid, bands of mixed-width tiles on an even gutter. */
export function GallerySection() {
  return (
    <S.Section>
      <S.Heading>you got all my love</S.Heading>
      <PhotoGrid layout={layout} images={coupleGalleryImages} maxBlockHeight="600px" />
    </S.Section>
  )
}
