import DemoForm from './Form'
import { Heading, Slot } from './ui'
import { CAMPUSES, CONTACT } from './data'
import { usePageMeta } from './lib'
export default function Contact() {
  usePageMeta('Contact', 'Contact Imperial International College: campus addresses, telephone, email and an enquiry form.')
  return (<section className="sec wrap"><Heading as="h1" kicker="Contact" title="We would be glad to hear from you." />
    <div className="two-col"><div><p><b>Main school line</b><br /><a href={CONTACT.phoneHref}>{CONTACT.phone}</a></p>
      {CAMPUSES.map(c => <p key={c.slug}><b>{c.name}</b><br />{c.address}<br /><a href={`mailto:${c.email}`}>{c.email}</a></p>)}
      <Slot label="Map to be added once verified location links are supplied" className="map" /></div>
      <div><h2>Send a message</h2><DemoForm submit="Send message" success="This is a demonstration. Your message has not been sent." fields={[{ name: 'name', label: 'Your name', type: 'text', required: true }, { name: 'email', label: 'Email address', type: 'email', required: true }, { name: 'msg', label: 'Message', type: 'textarea', required: true }]} /></div></div></section>)
}
