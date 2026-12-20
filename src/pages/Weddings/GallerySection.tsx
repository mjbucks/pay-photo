import { PhotoGrid, type PhotoGridBlock } from '../../components/PhotoGrid/PhotoGrid'
import { weddingGalleryImages } from '../../content/images/weddings'
import * as S from '../../components/GallerySection.styled'

// Each block is one band of the mockup grid, top to bottom, measured on a 751-wide content area.
// Heights are ~15% shorter than the mockup, per review.
const layout: PhotoGridBlock[] = [
  { columns: [260, 219, 261], areas: ['a b c', 'd b e'], aspectRatio: 751 / 258 },
  { columns: [1, 2], areas: ['a b'], aspectRatio: 751 / 306 },
  { columns: [1, 1, 1], areas: ['a b c'], aspectRatio: 751 / 282 },
  { columns: [1, 2], areas: ['a b'], aspectRatio: 751 / 306 },
  { columns: [221, 296, 222], areas: ['a b c', 'd b e'], aspectRatio: 751 / 258 },
  { columns: [1, 1, 2], areas: ['a b c'], aspectRatio: 751 / 235 },
  { columns: [1, 1, 1, 1], areas: ['a b c d'], aspectRatio: 751 / 188 },
  { columns: [442, 303], areas: ['a b', 'a c'], aspectRatio: 751 / 282 },
  { columns: [1, 1, 1, 1, 1], areas: ['a b c d e'], aspectRatio: 751 / 190 },
]

/** "let's get you married": the long wedding photo grid, bands of mixed-width tiles on an even gutter. */
export function GallerySection() {
  return (
    <S.Section>
      <S.Heading>let’s get you married</S.Heading>
      <PhotoGrid layout={layout} images={weddingGalleryImages} maxBlockHeight="600px" />
    </S.Section>
  )
}
