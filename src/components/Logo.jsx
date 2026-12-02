import logoLight from '../assets/PLAYMONETIX_2.svg'
import logoOnWhite from '../assets/PLAYMONETIX_2_onwhite.svg'

// Official Playmonetix logo, used exactly as supplied. The source file has a lot of empty
// canvas around the artwork, so the image is positioned inside a clipping box that matches
// the artwork's real bounds (x 68.7, y 722.2, 5273.3 x 876 of a 5349 x 2402 canvas).
// onWhite swaps in a copy whose white wordmark is dark navy, for white backgrounds.
// The SVG itself is untouched, so proportions and quality are preserved at any size.
const Logo = ({ className = 'h-8', onWhite = false }) => (
  <span
    role="img"
    aria-label="Playmonetix"
    className={`relative block shrink-0 overflow-hidden ${className}`}
    style={{ aspectRatio: '5273.3 / 876' }}
  >
    <img
      src={onWhite ? logoOnWhite : logoLight}
      alt=""
      aria-hidden="true"
      draggable="false"
      className="absolute max-w-none select-none"
      style={{ width: '101.435%', left: '-1.303%', top: '-82.45%', height: 'auto' }}
    />
  </span>
)

export default Logo
