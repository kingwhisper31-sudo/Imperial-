import { Link } from 'react-router-dom'
import { Btn, Heading, Img } from './ui'
import AchievementTabs from './AchievementTabs'
import Cta from './Cta'
import { CAMPUSES, NEWS, PH } from './data'
import { usePageMeta } from './lib'
const WHY = [
  ['Academic development', 'Teaching and examination preparation aimed at the best possible outcomes for every student.'],
  ['Discipline and character', 'Order, respect and integrity are treated as part of the education, not an extra.'],
  ['Student welfare', 'A supportive environment where students are known, guided and encouraged.'],
  ['Beyond the classroom', 'Sport, culture, debate and leadership help students grow into well-rounded people.'],
]
export default function Home() {
  usePageMeta('Home', 'Imperial International College: a day and boarding secondary school in Oyo State, Nigeria. Knowledge, Character, Excellence.')
  return (<>
    <section className="hero">
      <div className="hero-text wrap-l"><p className="kicker">Day and boarding secondary school, Oyo State</p>
        <h1>Building Excellence. Shaping Futures.</h1>
        <p className="lede">An environment where academic ambition, strong character and personal development come together.</p>
        <div className="row-btn"><Btn to="/admissions" variant="red">Apply for Admission</Btn><Btn to="/about" variant="ghost">Explore Our School</Btn></div></div>
      <div className="hero-img"><Img id={PH.hero} eager w={1600} alt="Secondary school students celebrating together (illustrative photograph)" pos="center 30%" /><span className="photo-tag">Illustrative photograph</span></div>
    </section>

    <section className="sec wrap intro">
      <div className="intro-img"><Img id={PH.classroom} w={900} alt="Students learning in a classroom (illustrative photograph)" /></div>
      <div><p className="motto">Knowledge, Character, Excellence.</p>
        <p className="lede">Imperial International College educates young people in a disciplined, caring setting across two campuses in Oyo State, for day students and boarders.</p>
        <p>We pursue knowledge through serious teaching, build character through order and example, and hold ourselves to excellence in everything students do.</p>
        <Btn to="/about" variant="ghost">Read about the college</Btn></div>
    </section>

    <section className="sec alt"><div className="wrap"><Heading kicker="Why Imperial" title="What shapes an Imperial education" />
      <ol className="why">{WHY.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
      <p className="note">Values described in general terms. Specific provisions will be confirmed by the school.</p></div></section>

    <section className="sec dark"><div className="wrap"><Heading light kicker="Academic Excellence" title="Excellence, measured through achievement.">How WAEC, BECE and JAMB achievements will be showcased. Demonstration content only.</Heading>
      <AchievementTabs compact light /><div className="mt"><Btn to="/academic-excellence" variant="red">Visit the Academic Excellence page</Btn></div></div></section>

    <section className="split-two">
      <Link to="/day-and-boarding" className="half"><Img id={PH.study} w={1000} alt="Students studying (illustrative photograph)" /><div className="over"><h2>Day School</h2><p>A full academic day, with students returning home each evening.</p><span className="more">Day & Boarding</span></div></Link>
      <Link to="/day-and-boarding" className="half"><Img id={PH.dorm} w={1000} alt="A dormitory room (illustrative photograph)" /><div className="over"><h2>Boarding School</h2><p>A residential community with structure, supervision and study.</p><span className="more">Day & Boarding</span></div></Link>
    </section>

    <section className="sec wrap"><Heading kicker="Student life" title="Learning continues after the bell">Sport, culture, debate, clubs and leadership shape confident students.</Heading>
      <div className="mosaic"><Img id={PH.sports} w={900} alt="Athletes on a running track (illustrative photograph)" className="m1" /><Img id={PH.music} w={700} alt="Students making music (illustrative photograph)" className="m2" /><Img id={PH.debate} w={700} alt="A student speaking at a debate (illustrative photograph)" className="m3" /><Img id={PH.group} w={900} alt="Students together outdoors (illustrative photograph)" className="m4" /></div>
      <div className="mt"><Btn to="/student-life" variant="ghost">Explore student life</Btn></div></section>

    <section className="sec alt"><div className="wrap"><Heading kicker="Our campuses" title="Two campuses, one college" />
      <div className="camp-pair">{CAMPUSES.map(c => <Link key={c.slug} to={`/campuses/${c.slug}`} className="camp-card"><Img id={c.img} w={900} alt={`${c.name} (illustrative photograph)`} /><h3>{c.name}</h3><p>{c.address}</p></Link>)}</div></div></section>

    <section className="sec wrap"><Heading kicker="News and events" title="From the school"><span className="note">Sample articles for demonstration.</span></Heading>
      <div className="news-prev"><Link to={`/news/${NEWS[0].slug}`} className="feat"><Img id={NEWS[0].img} w={1000} alt="" /><span className="badge">Sample article</span><h3>{NEWS[0].title}</h3><p>{NEWS[0].excerpt}</p></Link>
        <ul>{NEWS.slice(1, 4).map(n => <li key={n.slug}><Link to={`/news/${n.slug}`}><span className="badge">Sample · {n.tag}</span><h3>{n.title}</h3></Link></li>)}</ul></div></section>
    <Cta /></>)
                                                                                              }
