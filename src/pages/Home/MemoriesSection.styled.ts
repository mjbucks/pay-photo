import styled from 'styled-components'
import { ResponsiveImage } from '../../components/ResponsiveImage'

export const Section = styled.section`
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: start;
  gap: 2rem 1rem;
  background: ${({ theme }) => theme.colors.ivory};
  color: ${({ theme }) => theme.colors.espresso};
  padding: clamp(1.5rem, 6vw, 3.5rem) clamp(1.5rem, 8vw, 6rem);

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    gap: clamp(3rem, 9vw, 6rem) 0;
  }
`

const Photo = styled(ResponsiveImage)`
  display: block;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`

export const TopLeftPhoto = styled(Photo)`
  justify-self: start;
  width: clamp(140px, 15vw, 280px);
  aspect-ratio: 2 / 3;
`

export const TopRightPhoto = styled(Photo)`
  justify-self: end;
  width: clamp(120px, 13vw, 240px);
  aspect-ratio: 3 / 4;
`

// Bottom row follows the heading on mobile, where the heading takes its own row (see Center).
export const BottomLeftPhoto = styled(Photo)`
  order: 2;
  justify-self: start;
  width: clamp(150px, 17vw, 300px);
  aspect-ratio: 5 / 7;
`

export const BottomRightPhoto = styled(Photo)`
  order: 2;
  justify-self: end;
  width: 100%;
  aspect-ratio: 17 / 9;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    width: clamp(220px, 30vw, 500px);
  }
`

// On mobile there's no room to float the heading over the photos, so it gets its own full-width
// row between the two photo rows. From tablet up it's centered on the whole section, over the grid.
export const Center = styled.div`
  order: 1;
  grid-column: 1 / -1;
  text-align: center;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 1;
    width: min(90%, 34rem);
  }
`

export const Heading = styled.p`
  margin: 0 0 clamp(0.75rem, 2vw, 1.25rem);
  font-family: ${({ theme }) => theme.fonts.script};
  font-weight: 400;
  font-size: clamp(2.5rem, 6vw, 4rem);
`
