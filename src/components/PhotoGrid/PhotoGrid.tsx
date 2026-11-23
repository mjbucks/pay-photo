import type { ManifestImage } from '../../types/image'
import * as S from './PhotoGrid.styled'

export interface PhotoGridBlock {
  /** Relative column widths, measured off the mockup. */
  columns: number[]
  /** One grid-template-areas row per string; tiles fill areas a, b, c… in display order. */
  areas: string[]
  /** Block width / height in the mockup, so every block scales down as one with the page. */
  aspectRatio: number
}

interface PhotoGridProps {
  layout: PhotoGridBlock[]
  /** In display order; `null` leaves that tile's cell empty. */
  images: (ManifestImage | null)[]
  /** Caps each band's height on wide screens; the tiles still span the full width and crop to fill. */
  maxBlockHeight?: string
}

// Share of the grid's width an area spans, for the image's `sizes` hint.
function areaWidthFraction(block: PhotoGridBlock, area: string): number {
  const row = block.areas.find((areas) => areas.split(' ').includes(area))!.split(' ')
  const total = block.columns.reduce((sum, width) => sum + width, 0)
  const spanned = row.reduce((sum, name, index) => (name === area ? sum + block.columns[index] : sum), 0)
  return spanned / total
}

/** Bands of mixed-width photo tiles on an even gutter, filled from `images` in order. */
export function PhotoGrid({ layout, images, maxBlockHeight }: PhotoGridProps) {
  const blocks = layout.map((block, blockIndex) => {
    const areaNames = [...new Set(block.areas.join(' ').split(' '))]
    const start = layout
      .slice(0, blockIndex)
      .reduce((count, previous) => count + new Set(previous.areas.join(' ').split(' ')).size, 0)
    return {
      block,
      tiles: areaNames.map((area, index) => ({
        area,
        image: images[start + index],
        sizes: `${Math.ceil(areaWidthFraction(block, area) * 95)}vw`,
      })),
    }
  })

  return (
    <S.Blocks>
      {blocks.map(({ block, tiles }, blockIndex) => (
        <S.Block
          key={blockIndex}
          $columns={block.columns.map((width) => `${width}fr`).join(' ')}
          $areas={block.areas.map((row) => `"${row}"`).join(' ')}
          $rows={block.areas.length}
          $aspectRatio={block.aspectRatio}
          $maxHeight={maxBlockHeight}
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
  )
}
