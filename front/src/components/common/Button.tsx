import { Link, type LinkProps } from 'react-router'

export default function Button({ className = '', ...props }: LinkProps) {
  return <Link className={`ps-button ${className}`} {...props} />
}
