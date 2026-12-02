import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHero from '../components/PageHero'

const NotFound = () => (
  <div>
    <PageHero title="404 Page Not Found" words={3}>
      <div className="flex flex-col gap-4 sm:flex-row">
        <Link to="/" className="btn btn-primary">Home <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
        <Link to="/service" className="btn btn-ghost">Services</Link>
      </div>
    </PageHero>
    <div className="relative overflow-hidden bg-ink-50 py-16 text-center">
      <div className="dotted-grid-light pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <p className="text-gradient relative font-heading text-[8rem] font-extrabold leading-none opacity-30 sm:text-[12rem]" aria-hidden="true">404</p>
    </div>
  </div>
)

export default NotFound
