import { useState } from 'react'
import { ArrowRightIcon } from '../icons/ArrowRightIcon'
import { testimonialPairs, type TestimonialCategory } from '../../content/testimonials'
import * as S from './TestimonialsSection.styled'

const MIN_QUOTE_FONT_REM = 0.9
const MAX_QUOTE_FONT_REM = 1.7

// Every card is the same fixed height, so a quote's font size is picked from its length: long
// reviews shrink to fit that height, short ones grow to fill it rather than leaving it half-empty.
function quoteFontSize(quote: string): string {
  const fitRem = Math.sqrt(190000 / quote.length) / 16
  const rem = Math.min(MAX_QUOTE_FONT_REM, Math.max(MIN_QUOTE_FONT_REM, fitRem))
  return `${rem.toFixed(2)}rem`
}

function shuffled<T>(items: T[]): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

// Orders the review pairs for display: when a priority category is given (the page's own shoot
// type), its pair goes first and the rest follow in random order; otherwise all pairs are shuffled.
function orderPairs(priorityCategory?: TestimonialCategory) {
  if (!priorityCategory) return shuffled(testimonialPairs)

  const matching = testimonialPairs.filter((pair) => pair[0].category === priorityCategory)
  const rest = shuffled(testimonialPairs.filter((pair) => pair[0].category !== priorityCategory))
  return [...matching, ...rest]
}

interface TestimonialsSectionProps {
  /** Shoot type this page is about — its reviews are shown first. Omit to show all in random order. */
  priorityCategory?: TestimonialCategory
}

/** "Kind words" testimonials carousel: prev/next arrows swipe between review pairs by shoot type. */
export function TestimonialsSection({ priorityCategory }: TestimonialsSectionProps) {
  const [pairs] = useState(() => orderPairs(priorityCategory))
  const [pairIndex, setPairIndex] = useState(0)

  const showPrev = () => setPairIndex((index) => (index - 1 + pairs.length) % pairs.length)
  const showNext = () => setPairIndex((index) => (index + 1) % pairs.length)

  return (
    <S.Section>
      <S.Heading>kind words</S.Heading>
      <S.ReviewLink>
        leave a review{' '}
        <a
          href="https://docs.google.com/forms/d/e/1FAIpQLSel-cbRTeSeAhMQUvVd0vjMSDhH5DPinOy2aJcz1nVyDdPD4A/viewform"
          target="_blank"
          rel="noreferrer"
        >
          here
        </a>
      </S.ReviewLink>

      <S.Carousel>
        <S.NavButton type="button" $direction="prev" onClick={showPrev} aria-label="Show previous reviews">
          <ArrowRightIcon />
        </S.NavButton>
        <S.NavButton type="button" $direction="next" onClick={showNext} aria-label="Show next reviews">
          <ArrowRightIcon />
        </S.NavButton>

        <S.Cards>
          {pairs[pairIndex].map((testimonial, index) => (
            <S.Card key={index}>
              <S.Category>{testimonial.category}</S.Category>
              <S.Quote $fontSize={quoteFontSize(testimonial.quote)}>{testimonial.quote}</S.Quote>
            </S.Card>
          ))}
        </S.Cards>
      </S.Carousel>
    </S.Section>
  )
}
