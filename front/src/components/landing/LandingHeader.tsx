import Logo from '../common/Logo'
import Button from '../common/Button'

import type { NavItem } from '../../types/landing'

const links: NavItem[] = [
  { label: '주요 기능', href: '#features' },
  { label: '사용 방법', href: '#steps' },
]

export default function LandingHeader() {
  return (
    <header className="container ps-bar">
      <Logo />
      <nav>{links.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}</nav>
      <Button to="/login">로그인</Button>
    </header>
  )
}
