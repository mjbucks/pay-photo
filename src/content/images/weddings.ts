import veilKiss from '../../assets/weddings/veil-kiss.jpg?w=400;800;1200;1600&format=avif;webp;jpg&as=picture'
import firstDanceFilming from '../../assets/weddings/first-dance-filming.jpg?w=400;800;1200;1600&format=avif;webp;jpg&as=picture'
import stringLights from '../../assets/weddings/string-lights.jpg?w=400;800;1200;1600&format=avif;webp;jpg&as=picture'
import pineForest from '../../assets/weddings/pine-forest.jpg?w=400;800;1200;1600&format=avif;webp;jpg&as=picture'
import veilCloseup from '../../assets/weddings/veil-closeup.jpg?w=400;800;1200;1600&format=avif;webp;jpg&as=picture'
import weddingPartyTunnel from '../../assets/weddings/wedding-party-tunnel.jpg?w=400;800;1200;1600&format=avif;webp;jpg&as=picture'
import walkToCeremony from '../../assets/weddings/walk-to-ceremony.jpg?w=400;800;1200;1600&format=avif;webp;jpg&as=picture'
import grandparents from '../../assets/weddings/grandparents.jpg?w=400;800;1200;1600&format=avif;webp;jpg&as=picture'
import fieldVeil from '../../assets/weddings/field-veil.jpg?w=400;800;1200;1600&format=avif;webp;jpg&as=picture'
import blueBridesmaids from '../../assets/weddings/blue-bridesmaids.jpg?w=400;800;1200;1600&format=avif;webp;jpg&as=picture'
import bouquetHands from '../../assets/weddings/bouquet-hands.jpg?w=400;800;1200;1600&format=avif;webp;jpg&as=picture'
import brideReveal from '../../assets/weddings/bride-reveal.jpg?w=400;800;1200;1600&format=avif;webp;jpg&as=picture'
import floralArch from '../../assets/weddings/floral-arch.jpg?w=400;800;1200;1600&format=avif;webp;jpg&as=picture'
import groom from '../../assets/weddings/groom.jpg?w=400;800;1200;1600&format=avif;webp;jpg&as=picture'
import bridesmaidsDancing from '../../assets/weddings/bridesmaids-dancing.jpg?w=400;800;1200;1600&format=avif;webp;jpg&as=picture'
import mirrorBraids from '../../assets/weddings/mirror-braids.jpg?w=400;800;1200;1600&format=avif;webp;jpg&as=picture'
import gazebo from '../../assets/weddings/gazebo.jpg?w=400;800;1200;1600&format=avif;webp;jpg&as=picture'
import guests from '../../assets/weddings/guests.jpg?w=400;800;1200;1600&format=avif;webp;jpg&as=picture'
import vineyardTrain from '../../assets/weddings/vineyard-train.jpg?w=400;800;1200;1600&format=avif;webp;jpg&as=picture'
import torchlitDance from '../../assets/weddings/torchlit-dance.jpg?w=400;800;1200;1600&format=avif;webp;jpg&as=picture'
import ceremonyChairs from '../../assets/weddings/ceremony-chairs.jpg?w=400;800;1200;1600&format=avif;webp;jpg&as=picture'
import aisleDip from '../../assets/weddings/aisle-dip.jpg?w=400;800;1200;1600&format=avif;webp;jpg&as=picture'
import type { ManifestImage } from '../../types/image'

// The "let's get you married" photo grid, in display order. `null` marks a slot whose photo
// hasn't been added to the source folder yet; its grid cell stays empty until it is.
export const weddingGalleryImages: (ManifestImage | null)[] = [
  null, // gold wedding rings resting on a flower petal
  null, // couple touching noses, bride holding a bouquet, dark background
  null, // B&W couple cutting the cake outside a barn
  null, // B&W couple holding hands in a circle of dancing guests
  null, // couple embracing in a wide green field
  { picture: veilKiss, alt: 'Couple kissing beneath a sheer veil, the groom in a white suit', focus: '50% 30%' },
  {
    picture: firstDanceFilming,
    alt: "Black and white of the couple's first dance while an older guest films it on his phone",
    focus: '50% 70%',
  },
  { picture: stringLights, alt: 'Groom kissing the bride under string lights at night', focus: '50% 30%' },
  { picture: pineForest, alt: 'Couple embracing far off in a sunlit pine forest' },
  { picture: veilCloseup, alt: 'Close-up of the couple nose to nose beneath a glowing veil', focus: '50% 30%' },
  {
    picture: weddingPartyTunnel,
    alt: 'Wedding party raising bouquets into a tunnel as the couple walks through',
    focus: '50% 60%',
  },
  { picture: walkToCeremony, alt: 'Couple walking a winding path toward their outdoor ceremony' },
  { picture: grandparents, alt: 'Black and white of older guests sharing a laugh at a reception table' },
  { picture: fieldVeil, alt: 'Couple kissing beneath a veil in a green field', focus: '50% 80%' },
  { picture: blueBridesmaids, alt: 'Bride standing among bridesmaids in blue dresses holding flower baskets' },
  { picture: bouquetHands, alt: "Couple's hands with wedding rings resting on the bridal bouquet" },
  { picture: brideReveal, alt: 'Black and white of the groom turning to see the bride in a meadow', focus: '50% 70%' },
  { picture: floralArch, alt: 'Smiling bride holding her bouquet in front of a white floral arch', focus: '50% 70%' },
  { picture: groom, alt: 'Groom in a tan suit grinning as he adjusts his jacket', focus: '50% 30%' },
  { picture: bridesmaidsDancing, alt: 'Bride dancing with her bridesmaids in green and brown gowns' },
  { picture: mirrorBraids, alt: 'Black and white of the bride in the mirror as her hair is braided', focus: '50% 40%' },
  { picture: gazebo, alt: 'Couple sharing a first kiss under a white gazebo during the ceremony' },
  { picture: guests, alt: 'Black and white of guests turning in their seats at the reception' },
  { picture: vineyardTrain, alt: 'Bride with a long train walking through a vineyard', focus: '50% 65%' },
  { picture: torchlitDance, alt: 'Couple slow dancing between tiki torches under string lights in the pines' },
  {
    picture: ceremonyChairs,
    alt: 'Black and white of the couple embracing in the aisle between rows of chairs',
    focus: '50% 70%',
  },
  { picture: aisleDip, alt: 'Groom dipping the bride in the aisle as guests cheer' },
  null, // couple embracing in front of dark evergreens
  null, // B&W bride doing her makeup in a vanity mirror
  null, // close-up of a hand with a wedding band against a white dress
  null, // B&W couple dancing at the reception
  null, // couple walking hand in hand across a hilltop field
]
