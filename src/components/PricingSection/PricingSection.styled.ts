import styled from 'styled-components'
import { ArrowLink } from '../ArrowLink'

export const Section = styled.section`
  background: ${({ theme }) => theme.colors.ivory};
  color: ${({ theme }) => theme.colors.espresso};
  padding: 2.25rem clamp(1.5rem, 6vw, 3rem) clamp(3rem, 7vw, 4.5rem);
  text-align: center;
`

export const Heading = styled.h2`
  margin: 0 0 clamp(1.5rem, 3vw, 2rem);
  font-family: ${({ theme }) => theme.fonts.script};
  font-weight: 400;
  font-size: clamp(2.5rem, 6vw, 4rem);
  line-height: 1.2;
  color: ${({ theme }) => theme.colors.willow};
`

export const Collections = styled.ul`
  display: flex;
  flex-direction: column;
  gap: clamp(1.75rem, 3vw, 2.25rem);
  margin: 0;
  padding: 0;
  list-style: none;
`

export const Name = styled.h3`
  margin: 0 0 0.75rem;
  font-family: ${({ theme }) => theme.fonts.script};
  font-weight: 400;
  font-size: clamp(1.75rem, 3.5vw, 2.25rem);
  line-height: 1.2;
`

export const Details = styled.p`
  margin: 0;
  font-size: clamp(0.85rem, 1.2vw, 0.9375rem);
  line-height: 1.5;
`

export const Note = styled.p<{ $maxWidth?: string }>`
  max-width: ${({ $maxWidth }) => $maxWidth ?? 'none'};
  margin: 1.75rem auto;
  font-size: clamp(1rem, 1.3vw, 1.0625rem);
  font-weight: 500;
  line-height: 1.6;
`

export const Cta = styled(ArrowLink)`
  font-size: clamp(1rem, 1.3vw, 1.0625rem);
  font-weight: 700;
  letter-spacing: 0.3em;
  text-transform: none;
`
