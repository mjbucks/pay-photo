import * as S from './PricingSection.styled'

const collections = [
  { name: 'the essentials', details: 'up to 4 hours - $2,200' },
  { name: 'the classic', details: 'up to 8 hours - $3,000' },
  { name: 'the forever', details: 'up to 10 hours - $3,800' },
]

/** "Wedding Collections": package names and starting prices, linked to from the header eyebrow. */
export function PricingSection() {
  return (
    <S.Section id="pricing">
      <S.Heading>Wedding Collections</S.Heading>
      <S.Collections>
        {collections.map(({ name, details }) => (
          <li key={name}>
            <S.Name>{name}</S.Name>
            <S.Details>{details}</S.Details>
          </li>
        ))}
      </S.Collections>
      <S.Note>Full collections + all the little details are shared in my investment guide once you inquire!</S.Note>
      <S.Cta to="/contact">Let’s Work Together!</S.Cta>
    </S.Section>
  )
}
