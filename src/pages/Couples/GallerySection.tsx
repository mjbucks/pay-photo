import { coupleGalleryImages } from '../../content/images/couples'
import * as S from './GallerySection.styled'

const galleries = [
  { couple: 'Claire & Trafton', month: 'august', href: 'https://adobe.ly/4xnC4Kq' },
  { couple: 'Meg & Will', month: 'december', href: 'https://adobe.ly/4xBTMtY' },
  { couple: 'Lily & Manny', month: 'march', href: 'https://adobe.ly/4ysGKih' },
  { couple: 'Bella & Joey', month: 'february', href: 'https://adobe.ly/3UMzSO8' },
  { couple: 'Carly & Parker', month: 'august', href: 'https://adobe.ly/46MfhMF' },
  { couple: 'Mo & Walker', month: 'august', href: 'https://adobe.ly/4xaogSN' },
  { couple: 'Allie & Elias', month: 'july', href: 'https://adobe.ly/46ifAi7' },
  { couple: 'Lexi & Buddy', month: 'april', href: 'https://adobe.ly/4qHbIQW' },
  { couple: 'Emily & Zach', month: 'july', href: 'https://adobe.ly/4xhNDSD' },
  { couple: 'Morgan & Cooper', month: 'april', href: 'https://adobe.ly/4ygT5WV' },
]

/** "you got all my love": tilted polaroids of past couples sessions, each name linking to that couple's full gallery. */
export function GallerySection() {
  return (
    <S.Section>
      <S.Heading>you got all my love</S.Heading>
      <S.Grid>
        {galleries.map(({ couple, month, href }, index) => {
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
                <S.Name href={href} target="_blank" rel="noreferrer">
                  {couple}
                </S.Name>
                <S.Month>{month}</S.Month>
              </S.Polaroid>
            </S.Item>
          )
        })}
      </S.Grid>
    </S.Section>
  )
}
