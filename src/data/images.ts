/**
 * ALL SITE IMAGES LIVE HERE.
 * To replace a placeholder: drop the real photo into src/assets/images/
 * and change the matching import below. Nothing else needs to change.
 */
import heroAthlete from '../assets/images/hero-athlete.webp'
import ctaPullup from '../assets/images/cta-pullup.webp'

// ---- Placeholders (replace with real photos) ----
// Trainer photo placeholders: replace with real photos of Kashif and Shani (same names, .webp or .jpg)
import trainerKashif from '../assets/placeholders/trainer-kashif.svg'
import trainerShani from '../assets/placeholders/trainer-shani.svg'
import aboutInterior from '../assets/real/gym-floor.webp'
import facilityStrength from '../assets/real/plate-rack.webp'
import facilityCardio from '../assets/placeholders/facility-cardio.webp'
import facilityFunctional from '../assets/real/functional-corridor.webp'
import facilityLocker from '../assets/placeholders/facility-locker.webp'
import statsBack from '../assets/placeholders/stats-back.webp'
// ---- Real photos of Karachi Club (screenshots for now; swap for the originals when sent) ----
import realFloor from '../assets/real/gym-floor.webp'
import realCorridor from '../assets/real/functional-corridor.webp'
import realPlates from '../assets/real/plate-rack.webp'
import realStairs from '../assets/real/entrance-stairs.webp'
import realNeon from '../assets/real/neon-hall.webp'
import gallery5 from '../assets/placeholders/gallery-5.webp'
import gallery6 from '../assets/placeholders/gallery-6.webp'
import gallery7 from '../assets/placeholders/gallery-7.webp'
import gallery8 from '../assets/placeholders/gallery-8.webp'
import ctaFooter from '../assets/images/cta-footer.webp'
import video from '../assets/videos/video.mp4'

export const images = {
  heroAthlete,
  video,
  ctaFooter,
  trainerKashif,
  trainerShani,
  ctaPullup,
  aboutInterior,
  facilityStrength,
  facilityCardio,
  facilityFunctional,
  facilityLocker,
  statsBack,
  realFloor,
  realCorridor,
  realPlates,
  realStairs,
  realNeon,
  entranceStairs: realStairs,
  gallery: [gallery5, gallery6, gallery7, gallery8],
}
