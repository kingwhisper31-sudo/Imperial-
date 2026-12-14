import { lazy, Suspense, useEffect, useState } from 'react'
import { Outlet, Route, Routes, useLocation, Link } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
const L = (f: () => Promise<{ default: React.ComponentType }>) => lazy(f)
const Home = L(() => import('./Home')), About = L(() => import('./About')), Academics = L(() => import('./Academics')),
  Excellence = L(() => import('./Excellence')), Boarding = L(() => import('./Boarding')), Life = L(() => import('./Life')),
  Campuses = L(() => import('./Campuses')), Campus = L(() => import('./Campus')), Admissions = L(() => import('./Admissions')),
  News = L(() => import('./News')), Article = L(() => import('./Article')), GalleryPage = L(() => import('./GalleryPage')), Contact = L(() => import('./Contact'))
function NotFound() { return <section className="wrap sec"><h1>Page not found</h1><p>The page you are looking for does not exist. <Link to="/">Return to the homepage</Link>.</p></section> }
function Layout() {
  const { pathname } = useLocation(); const [top, setTop] = useState(false)
  useEffect(() => window.scrollTo(0, 0), [pathname])
  useEffect(() => { const f = () => setTop(window.scrollY > 700); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f) }, [])
  return (<><a className="skip" href="#main">Skip to content</a><Header />
    <main id="main" key={pathname} className="page"><Suspense fallback={<div className="wrap sec">Loading…</div>}><Outlet /></Suspense></main>
    <Footer />{top && <button className="to-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>}</>)
}
export default function App() {
  return (<Routes><Route element={<Layout />}>
    <Route index element={<Home />} /><Route path="about" element={<About />} /><Route path="academics" element={<Academics />} />
    <Route path="academic-excellence" element={<Excellence />} /><Route path="day-and-boarding" element={<Boarding />} /><Route path="student-life" element={<Life />} />
    <Route path="campuses" element={<Campuses />} /><Route path="campuses/:slug" element={<Campus />} /><Route path="admissions" element={<Admissions />} />
    <Route path="news" element={<News />} /><Route path="news/:slug" element={<Article />} /><Route path="gallery" element={<GalleryPage />} /><Route path="contact" element={<Contact />} />
    <Route path="*" element={<NotFound />} /></Route></Routes>)
}
