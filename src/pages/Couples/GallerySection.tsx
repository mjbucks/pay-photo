import { coupleGalleryImages } from '../../content/images/couples'
import * as S from './GallerySection.styled'

const galleries = [
  { couple: 'Claire & Trafton', month: 'august' },
  { couple: 'Meg & Will', month: 'december' },
  { couple: 'Lily & Manny', month: 'march' },
  { couple: 'Bella & Joey', month: 'february' },
  { couple: 'Carly & Parker', month: 'august' },
  { couple: 'Mo & Walker', month: 'august' },
  { couple: 'Allie & Elias', month: 'july' },
  { couple: 'Lexi & Buddy', month: 'april' },
  { couple: 'Emily & Zach', month: 'july' },
  { couple: 'Morgan & Cooper', month: 'april' },
]

/** "you got all my love": tilted polaroids of past couples sessions, captioned with the couple and month. */
export function GallerySection() {
  return (
    <S.Section>
      <S.Heading>you got all my love</S.Heading>
      <S.Grid>
        {galleries.map(({ couple, month }, index) => {
          const image = coupleGalleryImages[index]
          return (
            <S.Item key={couple}>
              <S.Polaroid>
                <S.PhotoSlot>
                  {image && (
                    <S.Photo
                      picture={image.picture}
                      alt={image.alt}
                      sizes="(min-width: 480px) 32vw, 73vw"
                      $focus={image.focus}
                    />
                  )}
                </S.PhotoSlot>
                <S.Name>{couple}</S.Name>
                <S.Month>{month}</S.Month>
              </S.Polaroid>
            </S.Item>
          )
        })}
      </S.Grid>
    </S.Section>
  )
}
