import styled from 'styled-components'
import { GalleryHeading } from '../../components/GalleryHeading.styled'

export const Section = styled.section`
  background: ${({ theme }) => theme.colors.ivory};
  padding: clamp(3.5rem, 7vw, 6.5rem) 2.75vw clamp(3.5rem, 7.7vw, 7rem);
`

export const Heading = styled(GalleryHeading)`
  margin-bottom: clamp(3rem, 7.5vw, 6.75rem);
`
