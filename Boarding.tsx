import PageHero from './PageHero'
import { Heading, Img, Placeholder } from './ui'
import Cta from './Cta'
import { PH } from './data'
import { usePageMeta } from './lib'
const List = ({ items }: { items: string[] }) => <ul className="plain">{items.map(i => <li key={i}><b>{i}</b><span className="note"> To be supplied</span></li>)}</ul>
export default function Boarding() {
  usePageMeta('Day & Boarding', 'Day school and boarding school education at Imperial International College.')
  return (<>
    <PageHero kicker="Day and boarding" title="Two ways to be part of Imperial." text="Students join as day pupils or as boarders, with the same standards and the same ambition." img={PH.group} alt="Students together (illustrative photograph)" />
    <section className="sec wrap prose-split"><div><Heading kicker="Day School" title="A full day of learning and activity" /><p>Day students enjoy the full academic and extracurricular programme and return home each evening.</p>
      <List items={['Learning environment', 'Academic experience', 'Student activities', 'Daily school experience', 'Student support']} /><Placeholder>Placeholder content. Presented as confirmed only once the school supplies details.</Placeholder></div>
      <div className="stack"><Img id={PH.study} w={900} alt="Students studying (illustrative photograph)" /><Img id={PH.classroom2} w={700} alt="A classroom (illustrative photograph)" className="small" /></div></section>
    <section className="sec dark"><div className="wrap prose-split rev"><div className="stack"><Img id={PH.dorm} w={900} alt="A dormitory room (illustrative photograph)" /><Img id={PH.reading} w={700} alt="A student reading (illustrative photograph)" className="small" /></div>
      <div><Heading light kicker="Boarding School" title="A home within the school" /><p>Boarding combines academic life with supervision, routine and community.</p>
        <List items={['Accommodation', 'Student welfare', 'Supervision', 'Meals', 'Study environment', 'Daily routines', 'Recreational activities']} /><p className="note">Editable placeholders. Not confirmed provisions.</p></div></div></section>
    <Cta /></>)
}
