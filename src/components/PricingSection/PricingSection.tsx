import type { ReactNode } from 'react'
import * as S from './PricingSection.styled'

interface Collection {
  name: string
  details: string
}

interface PricingSectionProps {
  heading: string
  collections: Collection[]
  note: ReactNode
  noteMaxWidth?: string
}

/** A gallery page's "… Collections": package names and starting prices, linked to from the header eyebrow. */
export function PricingSection({ heading, collections, note, noteMaxWidth }: PricingSectionProps) {
  return (
    <S.Section id="pricing">
      <S.Heading>{heading}</S.Heading>
      <S.Collections>
        {collections.map(({ name, details }) => (
          <li key={name}>
            <S.Name>{name}</S.Name>
            <S.Details>{details}</S.Details>
          </li>
        ))}
      </S.Collections>
      <S.Note $maxWidth={noteMaxWidth}>{note}</S.Note>
      <S.Cta to="/contact">Let’s Work Together!</S.Cta>
    </S.Section>
  )
}
