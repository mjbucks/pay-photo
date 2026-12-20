import { useState } from 'react'
import { ArrowRightIcon } from '../icons/ArrowRightIcon'
import { testimonialPairs, type TestimonialCategory } from '../../content/testimonials'
import * as S from './TestimonialsSection.styled'

function shuffled<T>(items: T[]): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

// Orders the review pairs for display: when a priority category is given (the page's own shoot
// type), its pairs go first and the rest follow in random order; otherwise all pairs are shuffled.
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
          {pairs[pairIndex].map((testimonial) => (
            <S.Card key={testimonial.quote}>
              <S.Category>{testimonial.category}</S.Category>
              <S.Quote>{testimonial.quote}</S.Quote>
            </S.Card>
          ))}
        </S.Cards>
      </S.Carousel>
    </S.Section>
  )
}
