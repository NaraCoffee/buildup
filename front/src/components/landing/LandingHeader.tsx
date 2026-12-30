import Logo from '../common/Logo'
import Button from '../common/Button'

import { navItem } from '../../data/landing'

export default function LandingHeader() {
  return (
    <header className="container ps-bar">
      <Logo />
      <nav>{navItem.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}</nav>
      <Button to="/login">로그인</Button>
    </header>
  )
}
