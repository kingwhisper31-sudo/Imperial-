import { useParams } from 'react-router-dom'
import { Btn, Img } from './ui'
import { NEWS } from './data'
import { usePageMeta } from './lib'
export default function Article() {
  const { slug } = useParams(); const a = NEWS.find(n => n.slug === slug)
  usePageMeta(a?.title ?? 'Article not found', a?.excerpt ?? 'Article not found')
  if (!a) return <section className="wrap sec"><h1>Article not found</h1><Btn to="/news">Back to news</Btn></section>
  return (<article className="wrap sec article"><span className="badge">Sample article · demonstration content</span><h1>{a.title}</h1><p className="lede">{a.excerpt}</p>
    <Img id={a.img} w={1400} alt={`${a.title} (illustrative photograph)`} eager /><p>[Article text to be supplied by the school.]</p><p className="note">This is placeholder content, not an official announcement. No dates or events are implied.</p><Btn to="/news" variant="ghost">All news</Btn></article>)
}
