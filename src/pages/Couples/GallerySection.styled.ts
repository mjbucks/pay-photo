import styled from 'styled-components'
import { GalleryHeading } from '../../components/GalleryHeading.styled'
import { ResponsiveImage } from '../../components/ResponsiveImage'

// Measured off the 1440-wide mockup: 500px polaroids, 87px apart, rows 48px apart. Everything inside a
// polaroid is sized in cqw of the polaroid's width, so each one scales down as a single unit.
export const Section = styled.section`
  background: ${({ theme }) => theme.colors.ivory};
  padding: clamp(3.5rem, 7vw, 6.5rem) 1.5rem;
`

export const Heading = styled(GalleryHeading)`
  margin-bottom: clamp(3rem, 9.6vw, 8.625rem);
`

export const Grid = styled.ul`
  display: grid;
  grid-template-columns: min(80vw, 31.25rem);
  justify-content: center;
  gap: 2.5rem;
  margin: 0;
  padding: 0;
  list-style: none;

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: repeat(2, 34.75vw);
    gap: 3.33vw 6vw;
  }
`

export const Item = styled.li`
  container-type: inline-size;

  &:nth-child(odd) {
    transform: rotate(2deg);
  }

  &:nth-child(even) {
    transform: rotate(-2deg);
  }
`

export const Polaroid = styled.div`
  padding: 4.75cqw 4.75cqw 6.4cqw;
  background: ${({ theme }) => theme.colors.ivory};
  box-shadow: 0 4px 10px rgba(42, 33, 21, 0.3);
  text-align: center;
`

export const PhotoSlot = styled.div`
  aspect-ratio: 9 / 10;
  border: 1px solid rgba(42, 33, 21, 0.4);
`

export const Photo = styled(ResponsiveImage)<{ $focus?: string }>`
  display: block;
  height: 100%;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: ${({ $focus }) => $focus ?? 'center'};
  }
`

export const Name = styled.a`
  display: block;
  width: fit-content;
  margin: 5cqw auto 0;
  font-family: ${({ theme }) => theme.fonts.script};
  font-size: 8cqw;
  line-height: 1.2;
  color: ${({ theme }) => theme.colors.espresso};
  text-decoration: underline;
  text-underline-offset: 0.12em;
  text-decoration-skip-ink: none;
`

export const Month = styled.p`
  margin: 3.8cqw 0 0;
  font-size: max(0.75rem, 3.2cqw);
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.espresso};
`
