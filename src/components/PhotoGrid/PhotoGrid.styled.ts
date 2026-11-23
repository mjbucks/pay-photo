import styled from 'styled-components'
import { ResponsiveImage } from '../ResponsiveImage'

// In vw, like the gallery sections' side padding, so the whole grid scales down proportionally at every width.
const GUTTER = '0.75vw'

export const Blocks = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${GUTTER};
`

export const Block = styled.div<{
  $columns: string
  $areas: string
  $rows: number
  $aspectRatio: number
  $maxHeight?: string
}>`
  display: grid;
  grid-template-columns: ${({ $columns }) => $columns};
  grid-template-rows: repeat(${({ $rows }) => $rows}, 1fr);
  grid-template-areas: ${({ $areas }) => $areas};
  gap: ${GUTTER};
  aspect-ratio: ${({ $aspectRatio }) => $aspectRatio};
  max-height: ${({ $maxHeight }) => $maxHeight ?? 'none'};
`

export const Photo = styled(ResponsiveImage)<{ $area: string; $focus?: string }>`
  grid-area: ${({ $area }) => $area};
  min-width: 0;
  min-height: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: ${({ $focus }) => $focus ?? 'center'};
  }
`
