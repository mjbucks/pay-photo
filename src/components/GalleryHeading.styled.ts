import styled from 'styled-components'

/** The script heading that opens each gallery page's photo section ("let’s get you married", "you got all my love"). */
export const GalleryHeading = styled.h2`
  margin: 0;
  text-align: center;
  font-family: ${({ theme }) => theme.fonts.script};
  font-weight: 400;
  font-size: clamp(1.75rem, 3.5vw, 2.5rem);
  line-height: 1.2;
  color: ${({ theme }) => theme.colors.denim};
`
