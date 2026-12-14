import { Btn } from './ui'
export default function Cta() {
  return (<section className="cta"><div className="wrap"><h2>Begin your child’s journey with Imperial.</h2>
    <p>Explore the school, ask about day or boarding places and speak to the admissions team.</p>
    <div className="row-btn"><Btn to="/admissions" variant="red">Apply for Admission</Btn><Btn to="/contact" variant="ghost-light">Contact the school</Btn></div></div></section>)
}
