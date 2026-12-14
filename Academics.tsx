import PageHero from './PageHero'
import { Btn, Heading, Img, Placeholder } from './ui'
import Cta from './Cta'
import { PH } from './data'
import { usePageMeta } from './lib'
const AREAS = ['Subjects', 'Curriculum', 'Learning methodology', 'Academic support', 'Science and technology', 'Learning resources']
export default function Academics() {
  usePageMeta('Academics', 'Junior and senior secondary education at Imperial International College, with preparation for BECE, WAEC and JAMB.')
  return (<>
    <PageHero kicker="Academics" title="Learning that is rigorous and well supported." text="Junior and senior secondary education, with preparation for national examinations." img={PH.classroom} alt="A classroom lesson (illustrative photograph)" />
    <section className="sec wrap two-col"><div><Heading kicker="Junior Secondary" title="Building strong foundations" /><p>The junior years establish the knowledge, study habits and confidence students need, leading to the BECE.</p><Placeholder>Placeholder: junior secondary details to be supplied.</Placeholder></div>
      <div><Heading kicker="Senior Secondary" title="Preparing for what comes next" /><p>The senior years deepen subject knowledge and prepare students for WAEC and JAMB, and for university.</p><Placeholder>Placeholder: senior secondary details to be supplied.</Placeholder></div></section>
    <section className="sec alt"><div className="wrap"><Heading kicker="Curriculum and learning" title="What students will find here" />
      <ul className="areas">{AREAS.map(a => <li key={a}><h3>{a}</h3><p className="note">Details to be supplied by the school.</p></li>)}</ul></div></section>
    <section className="sec wrap prose-split"><div><Img id={PH.lab} w={1000} alt="A science laboratory (illustrative photograph)" /></div><div><Heading title="Examination preparation" /><p>Students are prepared for the <b>BECE</b> at the end of junior secondary, and the <b>WAEC</b> and <b>JAMB</b> examinations in senior secondary.</p><p className="note">No success rates or accreditation claims are made in this demonstration.</p><Btn to="/academic-excellence" variant="ghost">See Academic Excellence</Btn></div></section>
    <Cta /></>)
    }
