import styled from 'styled-components'
import { GalleryHeading } from '../../components/GalleryHeading.styled'
import { ResponsiveImage } from '../../components/ResponsiveImage'

// Side padding and gutter are in vw so the whole grid scales down proportionally at every width.
const GUTTER = '0.75vw'

export const Section = styled.section`
  background: ${({ theme }) => theme.colors.ivory};
  padding: clamp(3.5rem, 7vw, 6.5rem) 2.75vw 2.25rem;
`

export const Heading = styled(GalleryHeading)`
  margin-bottom: clamp(3rem, 7vw, 6.25rem);
`

export const Blocks = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${GUTTER};
`

export const Block = styled.div<{ $columns: string; $areas: string; $rows: number; $aspectRatio: number }>`
  display: grid;
  grid-template-columns: ${({ $columns }) => $columns};
  grid-template-rows: repeat(${({ $rows }) => $rows}, 1fr);
  grid-template-areas: ${({ $areas }) => $areas};
  gap: ${GUTTER};
  aspect-ratio: ${({ $aspectRatio }) => $aspectRatio};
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
