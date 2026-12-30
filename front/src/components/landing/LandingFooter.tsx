import { Link } from 'react-router'
import { footerLinks } from '../../data/landing'
import Logo from '../common/Logo'

export default function LandingFooter() {
  return (
    <footer className="container ps-footer">
      <Logo />
      {footerLinks.map(({ title, links }) => (
        <nav key={title} aria-label={title}>
          <strong>{title}</strong>
          {links.map(({ label, to }) => to.startsWith('#')
            ? <a key={label} href={to}>{label}</a>
            : <Link key={label} to={to}>{label}</Link>
          )}
        </nav>
      ))}
    </footer>
  )
}
