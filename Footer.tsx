import logo from './logo.png'
import { Link } from 'react-router-dom'
import { CAMPUSES, CONTACT } from './data'
export default function Footer() {
  return (
    <footer className="site-footer"><div className="wrap">
      <div className="foot-grid">
        <div><span className="chip"><img src={logo} alt="Imperial International College logo" width="76" height="76" /></span>
          <p className="motto-sm">Knowledge, Character, Excellence.</p></div>
        <div><h3>Explore</h3><ul><li><Link to="/about">About Us</Link></li><li><Link to="/academics">Academics</Link></li><li><Link to="/academic-excellence">Academic Excellence</Link></li><li><Link to="/day-and-boarding">Day & Boarding</Link></li><li><Link to="/student-life">Student Life</Link></li></ul></div>
        <div><h3>School</h3><ul><li><Link to="/campuses">Our Campuses</Link></li><li><Link to="/admissions">Admissions</Link></li><li><Link to="/news">News & Events</Link></li><li><Link to="/gallery">Gallery</Link></li><li><Link to="/contact">Contact</Link></li></ul></div>
        <div><h3>Campuses</h3>
          {CAMPUSES.map(c => <p key={c.slug}><Link to={`/campuses/${c.slug}`}><b>{c.name}</b></Link><br />{c.address}<br />{c.phone && <><a href={c.phoneHref!}>{c.phone}</a><br /></>}<a href={`mailto:${c.email}`}>{c.email}</a></p>)}
        </div>
      </div>
      <p className="fine">© {new Date().getFullYear()} Imperial International College. Demonstration website: photographs are illustrative stock images and sample content is not official. Main line: <a href={CONTACT.phoneHref}>{CONTACT.phone}</a></p>
    </div></footer>)
}
