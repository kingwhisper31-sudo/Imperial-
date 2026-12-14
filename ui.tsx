import { ReactNode, useState } from 'react'
import { Link } from 'react-router-dom'
import { u } from './data'

export function Btn({ to, href, children, variant = 'solid' }: { to?: string; href?: string; children: ReactNode; variant?: 'solid' | 'red' | 'ghost' | 'ghost-light' }) {
  const c = `btn btn-${variant}`
  return to ? <Link className={c} to={to}>{children}</Link> : <a className={c} href={href}>{children}</a>
}
export function Heading({ kicker, title, children, light, as: Tag = 'h2' }: { kicker?: string; title: string; children?: ReactNode; light?: boolean; as?: 'h1' | 'h2' }) {
  return (<div className={`heading ${light ? 'light' : ''}`}>{kicker && <p className="kicker">{kicker}</p>}<Tag>{title}</Tag>{children && <p className="lede">{children}</p>}</div>)
}
export function Img({ id, alt, w = 1200, className = '', eager = false, pos = 'center' }: { id: string; alt: string; w?: number; className?: string; eager?: boolean; pos?: string }) {
  const [bad, setBad] = useState(false)
  if (bad) return <div className={`img-fallback ${className}`} role="img" aria-label={alt}><span>Photograph to be added</span></div>
  return <img className={`img ${className}`} src={u(id, w)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" style={{ objectPosition: pos }} onError={() => setBad(true)} />
}
export function Slot({ label, className = '' }: { label: string; className?: string }) {
  return <div className={`slot ${className}`} role="img" aria-label={label}><span>{label}</span></div>
}
export const Placeholder = ({ children = 'Placeholder: actual school information to be supplied.' }: { children?: ReactNode }) => <p className="note">{children}</p>
