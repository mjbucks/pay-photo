import styled from 'styled-components'
import { GalleryHeading } from './GalleryHeading.styled'

/** The Weddings and Couples photo sections: a script heading over a full-width PhotoGrid. */
export const Section = styled.section`
  background: ${({ theme }) => theme.colors.ivory};
  padding: clamp(3.5rem, 7vw, 6.5rem) 2.75vw 2.25rem;
`

export const Heading = styled(GalleryHeading)`
  margin-bottom: clamp(3rem, 7vw, 6.25rem);
`
