import { Camera } from 'lucide-react'
import { Link } from 'react-router'

export default function Logo() {
  return <Link className="ps-logo" to="/"><Camera aria-hidden />Picstory</Link>
}
