import { useParams } from 'react-router-dom'
import PageHero from './PageHero'
import { Btn, Heading, Placeholder, Slot } from './ui'
import Cta from './Cta'
import { CAMPUSES } from './data'
import { usePageMeta } from './lib'
export default function Campus() {
  const { slug } = useParams(); const c = CAMPUSES.find(x => x.slug === slug)
  usePageMeta(c?.name ?? 'Campus not found', c ? `${c.name} of Imperial International College, ${c.address}.` : 'Campus not found')
  if (!c) return <section className="wrap sec"><h1>Campus not found</h1><Btn to="/campuses">View both campuses</Btn></section>
  return (<>
    <PageHero kicker="Campus" title={c.name} text={c.address} img={c.img} alt={`${c.name} (illustrative photograph)`} />
    <section className="sec wrap two-col"><div><Heading title="About this campus" /><p>[Campus introduction to be supplied.]</p><Placeholder /></div>
      <div><Heading title="Day and boarding" /><p>[Day and boarding arrangements at this campus to be supplied.]</p><Placeholder /></div></section>
    <section className="sec alt"><div className="wrap"><Heading title="Facilities" /><div className="recog">{[1, 2, 3].map(i => <div key={i}><Slot label="Facility photograph to be supplied" /><h3>[Facility name]</h3><p className="note">No facilities are claimed until confirmed.</p></div>)}</div></div></section>
    <section className="sec wrap two-col"><div><Heading title="Location" /><p>{c.address}</p><p className="note">Map and directions will be added once verified links are supplied.</p></div>
      <div><Heading title="Contact" />{c.phone && <p>Telephone: <a href={c.phoneHref!}>{c.phone}</a></p>}<p>Email: <a href={`mailto:${c.email}`}>{c.email}</a></p><Btn to="/contact">Make an enquiry</Btn></div></section>
    <Cta /></>)
}
