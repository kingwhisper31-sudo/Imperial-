import { useCallback, useEffect, useRef, useState } from 'react'
import { GALLERY, GAL_CATS, u } from './data'
import { Img } from './ui'
export default function Gallery() {
  const [cat, setCat] = useState('All'); const [open, setOpen] = useState<number | null>(null)
  const list = GALLERY.filter(g => cat === 'All' || g.cat === cat); const ref = useRef<HTMLButtonElement>(null)
  const step = useCallback((d: number) => setOpen(i => i === null ? i : (i + d + list.length) % list.length), [list.length])
  useEffect(() => {
    if (open === null) return
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }
    document.addEventListener('keydown', k); document.body.style.overflow = 'hidden'; ref.current?.focus()
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [open, step])
  const cur = open !== null ? list[open] : null
  return (<>
    <div className="filters" role="group" aria-label="Gallery categories">{GAL_CATS.map(c => <button key={c} className={cat === c ? 'on' : ''} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}</div>
    <div className="masonry">{list.map((g, i) => (
      <button key={g.title + i} className={`m-item a${i % 4}`} onClick={() => setOpen(i)} aria-label={`Open image: ${g.title}`}>
        <Img id={g.img} w={800} alt={`${g.title} (illustrative photograph)`} /><span className="cap">{g.title}</span></button>))}</div>
    {cur && <div className="lightbox" role="dialog" aria-modal="true" aria-label={cur.title} onClick={() => setOpen(null)}>
      <div className="lb-inner" onClick={e => e.stopPropagation()}>
        <img src={u(cur.img, 1600)} alt={`${cur.title} (illustrative photograph)`} />
        <p>{cur.title} · {cur.cat} · {open! + 1} of {list.length}</p>
        <div className="lb-ctl"><button onClick={() => step(-1)} aria-label="Previous image">← Previous</button><button ref={ref} onClick={() => setOpen(null)}>Close</button><button onClick={() => step(1)} aria-label="Next image">Next →</button></div>
      </div></div>}
  </>)
    }
