import { Link } from 'react-router-dom'
import PageHero from './PageHero'
import { Btn, Img } from './ui'
import Cta from './Cta'
import { CAMPUSES, PH } from './data'
import { usePageMeta } from './lib'
export default function Campuses() {
  usePageMeta('Our Campuses', 'Difficult Campus (Ojoo–Oyo Road, Ibadan) and Alabata Campus (Iseyin Road, Oyo State).')
  return (<>
    <PageHero kicker="Our campuses" title="Two campuses, one college." text="Imperial International College teaches on two campuses in Oyo State." img={PH.building} alt="School buildings (illustrative photograph)" />
    <section className="sec wrap">{CAMPUSES.map((c, i) => (
      <article key={c.slug} className={`life-row ${i % 2 ? 'rev' : ''}`}><Img id={c.img} w={1000} alt={`${c.name} (illustrative photograph)`} />
        <div><h2>{c.name}</h2><p>{c.address}</p>{c.phone && <p>Telephone: <a href={c.phoneHref!}>{c.phone}</a></p>}<p>Email: <a href={`mailto:${c.email}`}>{c.email}</a></p>
          <p className="note">Campus introduction, facilities and day and boarding details to be supplied.</p>
          <div className="row-btn"><Btn to={`/campuses/${c.slug}`}>Campus details</Btn><Btn to="/contact" variant="ghost">Enquire</Btn></div></div></article>))}
      <p className="note">Prefer to compare? Visit <Link to="/campuses/difficult">Difficult</Link> and <Link to="/campuses/alabata">Alabata</Link>.</p></section>
    <Cta /></>)
}
