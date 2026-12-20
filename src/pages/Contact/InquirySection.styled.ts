import styled, { css } from 'styled-components'
import { ResponsiveImage } from '../../components/ResponsiveImage'

export const Section = styled.section`
  background: ${({ theme }) => theme.colors.ivory};
  color: ${({ theme }) => theme.colors.espresso};
  padding: clamp(3.5rem, 10vw, 6rem) clamp(1.25rem, 6vw, 3rem) clamp(4rem, 12vw, 7rem);
`

export const Frame = styled.div`
  position: relative;
  width: 100%;
`

export const Intro = styled.p`
  margin: 0 0 clamp(1.5rem, 5vw, 2.5rem);
  text-align: center;
  font-family: ${({ theme }) => theme.fonts.script};
  font-style: italic;
  font-weight: 400;
  font-size: clamp(1.25rem, 3vw, 1.75rem);
  color: ${({ theme }) => theme.colors.denim};
`

export const PhotosWrap = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin: 0 0 2rem;

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: block;
    position: absolute;
    inset: 0;
    margin: 0;
  }
`

const photoBase = css`
  display: block;
  flex: 0 0 calc(50% - 0.375rem);
  aspect-ratio: 3 / 4;
  box-shadow: 0 0.5rem 1.5rem rgba(42, 33, 21, 0.18);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    position: absolute;
    flex: none;
  }
`

const Photo = styled(ResponsiveImage)`
  ${photoBase}
`

export const PhotoRunning = styled(Photo)`
  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    top: 5%;
    left: 0;
    width: clamp(7rem, 10vw, 12rem);
    aspect-ratio: 3 / 4;
  }
`

export const PhotoGrass = styled(Photo)`
  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    top: 7%;
    right: 0;
    width: clamp(6rem, 9vw, 10rem);
    aspect-ratio: 4 / 3;
  }
`

export const PhotoProposal = styled(Photo)`
  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    top: 22%;
    right: 0;
    width: clamp(8rem, 12vw, 14rem);
    aspect-ratio: 4 / 5;
  }
`

export const PhotoHeels = styled(Photo)`
  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    top: 27%;
    left: 6%;
    width: clamp(5.5rem, 7vw, 8rem);
    aspect-ratio: 3 / 4;
  }
`

export const PhotoRing = styled(Photo)`
  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    top: 54%;
    left: 0;
    width: clamp(7rem, 10vw, 12rem);
    aspect-ratio: 4 / 5;
  }
`

export const PhotoFlowers = styled(Photo)`
  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    top: 53%;
    right: 6%;
    width: clamp(5.5rem, 7vw, 8rem);
    aspect-ratio: 2 / 3;
  }
`

export const PhotoHands = styled(Photo)`
  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    top: 80%;
    left: 2%;
    width: clamp(7rem, 10vw, 12rem);
    aspect-ratio: 1 / 1;
  }
`

export const PhotoSnow = styled(Photo)`
  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    top: 78%;
    right: 1%;
    width: clamp(6.5rem, 9vw, 11rem);
    aspect-ratio: 4 / 5;
  }
`

export const Panel = styled.div`
  position: relative;
  z-index: 1;
  margin: 0 auto;
  width: 100%;
  max-width: clamp(28rem, 48vw, 46rem);
  background: ${({ theme }) => theme.colors.espresso};
  color: ${({ theme }) => theme.colors.ivory};
  border-radius: 0.5rem;
  padding: clamp(2.25rem, 6vw, 3.25rem) clamp(1.75rem, 6vw, 3rem);
`

export const PanelHeading = styled.h2`
  margin: 0 0 0.75rem;
  text-align: center;
  font-family: ${({ theme }) => theme.fonts.script};
  font-weight: 400;
  font-size: clamp(1.9rem, 5.5vw, 2.5rem);
`

export const PanelText = styled.p`
  margin: 0 0 1.5rem;
  text-align: center;
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 0.95rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.ivoryMuted};
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
`

export const Row = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.1rem;

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: row;
    gap: 1.5rem;
  }
`

export const Field = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`

export const Label = styled.label`
  font-family: ${({ theme }) => theme.fonts.serif};
  font-weight: 500;
  font-size: 0.78rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`

const fieldStyle = css`
  width: 100%;
  border: none;
  border-bottom: 1px solid ${({ theme }) => theme.colors.ivoryMuted};
  background: transparent;
  padding: 0 0 0.5rem;
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.ivory};

  &::placeholder {
    font-style: italic;
    color: ${({ theme }) => theme.colors.ivoryMuted};
  }

  &:focus {
    outline: none;
    border-bottom-color: ${({ theme }) => theme.colors.ivory};
  }
`

export const Input = styled.input`
  ${fieldStyle}
`

export const TextArea = styled.textarea`
  ${fieldStyle}
  resize: none;
  overflow: hidden;
  line-height: 1.5;
  min-height: clamp(3.75rem, 8vw, 5rem);
`

export const Honeypot = styled.input`
  position: absolute;
  left: -9999px;
`

export const Actions = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 0.5rem;
`

export const SubmitButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  border: none;
  background: none;
  padding: 0;
  font-family: ${({ theme }) => theme.fonts.serif};
  font-size: 1rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  text-decoration: underline;
  text-underline-offset: 0.3em;
  color: ${({ theme }) => theme.colors.ivory};
  cursor: pointer;

  &:disabled {
    cursor: progress;
  }

  svg {
    width: 1.2rem;
    height: auto;
  }
`

export const Note = styled.p`
  margin: 1rem 0 0;
  text-align: center;
  font-family: ${({ theme }) => theme.fonts.serif};
  font-style: italic;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.ivoryMuted};
`

export const Status = styled(Note)`
  margin-top: 0.75rem;

  &:empty {
    margin: 0;
  }
`
