import PageHero from './PageHero'
import DemoForm, { Field } from './Form'
import { Heading, Placeholder } from './ui'
import Cta from './Cta'
import { PH } from './data'
import { usePageMeta } from './lib'
const FIELDS: Field[] = [
  { name: 'guardian', label: 'Parent or guardian name', type: 'text', required: true }, { name: 'email', label: 'Email address', type: 'email', required: true },
  { name: 'phone', label: 'Phone number', type: 'tel', required: true }, { name: 'student', label: 'Student’s name', type: 'text', required: true },
  { name: 'class', label: 'Class applying for', type: 'select', required: true, options: ['JSS 1', 'JSS 2', 'JSS 3', 'SS 1', 'SS 2', 'SS 3'] },
  { name: 'campus', label: 'Preferred campus', type: 'select', required: true, options: ['Difficult Campus', 'Alabata Campus'] },
  { name: 'mode', label: 'Day or boarding', type: 'select', required: true, options: ['Day', 'Boarding'] }, { name: 'msg', label: 'Additional message', type: 'textarea' },
]
const FAQ = [['Does the school offer boarding?', 'Imperial International College offers day and boarding education.'], ['What are the admission requirements?', 'Placeholder: requirements to be supplied by the school.'], ['How do I enquire?', 'Use the form on this page or contact a campus directly through the Contact page.'], ['Which campus should I choose?', 'Both campuses welcome enquiries. See the Our Campuses page for details.']]
export default function Admissions() {
  usePageMeta('Admissions', 'Admissions at Imperial International College: process, requirements, junior and senior secondary entry, and an enquiry form.')
  return (<>
    <PageHero kicker="Admissions" title="Join the Imperial community." text="Ask about places for junior and senior secondary, for day or boarding students." img={PH.students} alt="Students in conversation (illustrative photograph)" />
    <section className="sec wrap"><Heading title="How admission works" /><ol className="steps">{[['Enquire', 'Send an enquiry through the form below or contact a campus.'], ['Visit and assess', 'Details of visits and assessment to be supplied.'], ['Receive an offer', 'Details of offers to be supplied.'], ['Enrol', 'Details of enrolment to be supplied.']].map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol></section>
    <section className="sec alt"><div className="wrap two-col"><div><h2>Junior Secondary admission</h2><p>Entry into JSS 1 and beyond.</p><Placeholder>Requirements to be supplied.</Placeholder></div><div><h2>Senior Secondary admission</h2><p>Entry into SS 1 and beyond.</p><Placeholder>Requirements to be supplied.</Placeholder></div></div></section>
    <section className="sec wrap two-col"><div><Heading title="Frequently asked questions" />{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      <div><Heading title="Admission enquiry" /><DemoForm fields={FIELDS} submit="Send enquiry" success="This is a demonstration. No application or enquiry has been transmitted." /></div></section>
    <Cta /></>)
}
