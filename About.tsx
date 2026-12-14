import PageHero from './PageHero'
import { Heading, Img, Placeholder, Slot } from './ui'
import Cta from './Cta'
import { PH } from './data'
import { usePageMeta } from './lib'
export default function About() {
  usePageMeta('About Us', 'About Imperial International College: our philosophy, values, vision and mission, and our commitment to every student.')
  return (<>
    <PageHero kicker="About us" title="A college built on knowledge, character and excellence." text="Imperial International College is a day and boarding secondary school serving families in Oyo State." img={PH.building} alt="School building (illustrative photograph)" />
    <section className="sec wrap prose-split"><Heading title="Our philosophy" />
      <div><p className="lede">Education is more than examination results. It is the shaping of capable, principled young people.</p>
        <p>Knowledge gives students the foundation to succeed. Character gives them the integrity to use it well. Excellence is the standard we ask of ourselves and of them.</p>
        <p className="motto">Knowledge, Character, Excellence.</p></div></section>
    <section className="sec alt"><div className="wrap two-col"><div><h2>Vision</h2><p>[Official vision statement to be supplied by the school.]</p><Placeholder /></div>
      <div><h2>Mission</h2><p>[Official mission statement to be supplied by the school.]</p><Placeholder /></div></div></section>
    <section className="sec wrap"><Heading kicker="Educational values" title="What we hold to" />
      <dl className="values">{[['Knowledge', 'Serious teaching and a love of learning.'], ['Character', 'Honesty, discipline and respect.'], ['Excellence', 'High standards in work and conduct.'], ['Welfare', 'A supportive place for every student.']].map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></section>
    <section className="sec alt"><div className="wrap principal"><Slot label="Principal’s portrait to be supplied" /><div><Heading kicker="Principal’s message" title="A word from the Principal" />
      <p>[The Principal’s message will appear here once supplied.]</p><p><b>[Name of Principal]</b></p><Placeholder /></div></div></section>
    <section className="sec wrap"><Heading kicker="Leadership and administration" title="The people who lead the school" /><div className="leaders">{[1, 2, 3].map(i => <div key={i}><Slot label="Portrait to be supplied" /><h3>[Name]</h3><p className="note">[Role] · to be supplied</p></div>)}</div></section>
    <section className="sec alt"><div className="wrap prose-split"><Heading title="Our commitment to students" /><div><p className="lede">Every student deserves to be taught well, known personally and held to a high standard.</p><Img id={PH.teacher} w={1000} alt="A teacher with students (illustrative photograph)" /></div></div></section>
    <Cta /></>)
}
