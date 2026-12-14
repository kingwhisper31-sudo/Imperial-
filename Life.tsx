import PageHero from './PageHero'
import { Img } from './ui'
import Cta from './Cta'
import { PH } from './data'
import { usePageMeta } from './lib'
const ACT = [['Sports and athletics', PH.sports], ['Cultural activities', PH.music], ['Clubs and societies', PH.group], ['Debates and competitions', PH.debate], ['Student leadership', PH.teacher], ['Excursions', PH.building], ['School celebrations', PH.hero], ['Creative activities', PH.library]]
export default function Life() {
  usePageMeta('Student Life', 'Sports, culture, clubs, debates and leadership at Imperial International College.')
  return (<>
    <PageHero kicker="Student life" title="Character is built beyond the classroom." text="Sport, culture, debate and leadership give students confidence and a sense of belonging." img={PH.sports} alt="Athletes on a track (illustrative photograph)" />
    <section className="sec wrap">{ACT.map(([t, img], i) => (
      <article key={t} className={`life-row ${i % 2 ? 'rev' : ''}`}><Img id={img} w={1000} alt={`${t} (illustrative photograph)`} /><div><h2>{t}</h2><p>Description of {t.toLowerCase()} at Imperial International College.</p><p className="note">Placeholder: details to be supplied by the school.</p></div></article>))}</section>
    <Cta /></>)
}
