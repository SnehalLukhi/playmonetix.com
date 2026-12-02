import { Link } from 'react-router-dom'
import { ExternalLink, Sparkles } from 'lucide-react'
import Photo from './Photo'

// Sponsored placeholder banner carried over from the original site.
const AdBanner = ({ title = 'Sponsored', image, to = '/offer', label = 'Learn More', onClick }) => (
  <div className="overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-card">
    {image && (
      <Link to={to} onClick={onClick} tabIndex={-1} aria-hidden="true" className="block">
        <Photo src={image} alt="" className="h-28 sm:h-36" />
      </Link>
    )}
    <div className="flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
      <div>
        <div className="flex items-center gap-2 font-heading text-base font-bold text-ink-900 sm:text-lg">
          <Sparkles className="h-4 w-4 text-primary-500" aria-hidden="true" />
          {title}
        </div>
        <div className="mt-1 text-sm text-ink-400">Ad space — 300x250</div>
      </div>
      <Link to={to} onClick={onClick} className="btn btn-primary btn-sm">
        {label}
        <ExternalLink className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  </div>
)

export default AdBanner
