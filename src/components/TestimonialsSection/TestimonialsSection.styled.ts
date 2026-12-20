import styled from 'styled-components'

export const Section = styled.section`
  background: ${({ theme }) => theme.colors.espresso};
  color: ${({ theme }) => theme.colors.ivory};
  padding: clamp(2.5rem, 7vw, 4.5rem) clamp(1.5rem, 6vw, 3rem);
  text-align: center;
`

export const Heading = styled.h2`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.script};
  font-weight: 400;
  font-size: clamp(2.5rem, 6vw, 4rem);
`

export const ReviewLink = styled.p`
  margin: 0.5rem 0 0;
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: clamp(0.9rem, 1.6vw, 1.05rem);

  a {
    text-decoration: underline;
    text-underline-offset: 0.25em;
  }
`

export const Carousel = styled.div`
  position: relative;
  margin-top: clamp(2rem, 6vw, 3.5rem);
`

export const NavButton = styled.button<{ $direction: 'prev' | 'next' }>`
  position: absolute;
  top: 50%;
  ${({ $direction }) => ($direction === 'prev' ? 'left: 0;' : 'right: 0;')}
  transform: translateY(-50%);
  z-index: 1;
  color: ${({ theme }) => theme.colors.denim};

  svg {
    width: clamp(1.5rem, 3vw, 2rem);
    height: auto;
    ${({ $direction }) => ($direction === 'prev' ? 'transform: rotate(180deg);' : '')}
  }
`

export const Cards = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(1.5rem, 4vw, 2.5rem);
  padding: 0 clamp(2.5rem, 8vw, 4.5rem);

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: row;
    align-items: stretch;
    justify-content: center;
  }
`

const ruleBorder = '1px solid rgba(42, 33, 21, 0.1)'

export const Card = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 40rem;
  // Otherwise aspect-ratio turns min-height into a 33rem minimum width, and the side-by-side cards
  // overflow at tablet widths.
  min-width: 0;
  min-height: 22rem;
  aspect-ratio: 3 / 2;
  background: ${({ theme }) => theme.colors.ivory};
  color: ${({ theme }) => theme.colors.espresso};
  border-radius: 0.25rem;
  padding: clamp(1.25rem, 3vw, 1.875rem) clamp(1rem, 3vw, 1.75rem);
`

export const Category = styled.p`
  margin: 0;
  padding-bottom: clamp(0.75rem, 2.5vw, 1rem);
  border-bottom: ${ruleBorder};
  text-align: center;
  font-family: ${({ theme }) => theme.fonts.script};
  font-weight: 400;
  font-size: clamp(1.15rem, 2.5vw, 1.4rem);
`

// Short reviews sit centered between the two rules; `safe` start-aligns long ones instead, so they
// scroll from their first line rather than having it cut off above the scroll area.
export const Quote = styled.p`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: safe center;
  overflow-y: auto;
  scrollbar-width: thin;
  margin: 0;
  padding-block: 0.75rem;
  border-bottom: ${ruleBorder};
  text-align: left;
  font-family: ${({ theme }) => theme.fonts.script};
  font-size: 0.875rem;
  line-height: 1.6;
`
