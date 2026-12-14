import { Link } from 'react-router-dom'
import PageHero from './PageHero'
import { Img } from './ui'
import { NEWS, PH } from './data'
import { usePageMeta } from './lib'
export default function News() {
  usePageMeta('News & Events', 'School news, announcements and events at Imperial International College. Sample articles for demonstration.')
  const [f, ...rest] = NEWS
  return (<>
    <PageHero kicker="News and events" title="The Imperial newsroom." text="Announcements, academic news, sports and student achievements. Articles below are samples." img={PH.library} alt="Books in a library (illustrative photograph)" />
    <section className="sec wrap"><Link to={`/news/${f.slug}`} className="feat-big"><Img id={f.img} w={1400} alt="" /><div><span className="badge">Featured · sample article</span><h2>{f.title}</h2><p>{f.excerpt}</p></div></Link>
      <div className="news-grid">{rest.map(n => <Link key={n.slug} to={`/news/${n.slug}`}><Img id={n.img} w={800} alt="" /><span className="badge">Sample · {n.tag}</span><h3>{n.title}</h3><p>{n.excerpt}</p></Link>)}</div>
      <div className="events"><h2>Upcoming events</h2><p className="note">No events are published. Event details and dates to be supplied by the school.</p></div></section></>)
}
