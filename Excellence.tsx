import AchievementTabs from './AchievementTabs'
import Cta from './Cta'
import { Heading, Img, Slot } from './ui'
import { PH } from './data'
import { usePageMeta } from './lib'
export default function Excellence() {
  usePageMeta('Academic Excellence', 'Examination achievement at Imperial International College: WAEC, BECE and JAMB showcase, performance archive and recognition.')
  return (<>
    <section className="dark hero-dark"><div className="wrap"><p className="kicker">Academic Excellence</p><h1>Excellence Measured Through Achievement.</h1>
      <p className="lede">Dedication, discipline and academic development, shown through the results students earn.</p></div></section>
    <div className="band"><Img id={PH.hero} w={1600} alt="Graduating students celebrating (illustrative photograph)" eager /></div>
    <section className="sec wrap"><Heading title="Examination showcase and performance archive">Choose an examination, then browse by year. All entries below are demonstration layouts.</Heading><AchievementTabs /></section>
    <section className="sec alt"><div className="wrap"><Heading kicker="Academic recognition" title="Awards and success stories" />
      <div className="recog">{['Awards', 'Outstanding performances', 'Competition achievements', 'University admission stories'].map(t => <div key={t}><Slot label="Photograph to be supplied" /><h3>{t}</h3><p className="note">Actual school records to be supplied.</p></div>)}</div></div></section>
    <Cta /></>)
}
