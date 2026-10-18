import { weddingGalleryImages } from '../../content/images/weddings'
import * as S from './GallerySection.styled'

interface GalleryBlock {
  /** Relative column widths, measured off the mockup. */
  columns: number[]
  /** One grid-template-areas row per string; tiles fill areas a, b, c… in display order. */
  areas: string[]
  /** Block width / height in the mockup, so every block scales down as one with the page. */
  aspectRatio: number
}

// Each block is one band of the mockup grid, top to bottom, measured on a 751-wide content area.
// Heights are ~15% shorter than the mockup, per review.
const layout: GalleryBlock[] = [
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

// Share of the grid's width an area spans, for the image's `sizes` hint.
function areaWidthFraction(block: GalleryBlock, area: string): number {
  const row = block.areas.find((areas) => areas.split(' ').includes(area))!.split(' ')
  const total = block.columns.reduce((sum, width) => sum + width, 0)
  const spanned = row.reduce((sum, name, index) => (name === area ? sum + block.columns[index] : sum), 0)
  return spanned / total
}

const blocks = layout.map((block, blockIndex) => {
  const areaNames = [...new Set(block.areas.join(' ').split(' '))]
  const start = layout
    .slice(0, blockIndex)
    .reduce((count, previous) => count + new Set(previous.areas.join(' ').split(' ')).size, 0)
  return {
    block,
    tiles: areaNames.map((area, index) => ({
      area,
      image: weddingGalleryImages[start + index],
      sizes: `${Math.ceil(areaWidthFraction(block, area) * 95)}vw`,
    })),
  }
})

/** "let's get you married": the long wedding photo grid, bands of mixed-width tiles on an even gutter. */
export function GallerySection() {
  return (
    <S.Section>
      <S.Heading>let’s get you married</S.Heading>
      <S.Blocks>
        {blocks.map(({ block, tiles }, blockIndex) => (
          <S.Block
            key={blockIndex}
            $columns={block.columns.map((width) => `${width}fr`).join(' ')}
            $areas={block.areas.map((row) => `"${row}"`).join(' ')}
            $rows={block.areas.length}
            $aspectRatio={block.aspectRatio}
          >
            {tiles.map(
              ({ area, image, sizes }) =>
                image && (
                  <S.Photo
                    key={area}
                    picture={image.picture}
                    alt={image.alt}
                    sizes={sizes}
                    $area={area}
                    $focus={image.focus}
                  />
                ),
            )}
          </S.Block>
        ))}
      </S.Blocks>
    </S.Section>
  )
}
