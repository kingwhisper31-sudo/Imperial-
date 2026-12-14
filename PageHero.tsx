import { Heading, Img } from './ui'
export default function PageHero({ kicker, title, text, img, alt }: { kicker: string; title: string; text: string; img: string; alt: string }) {
  return (<section className="page-hero"><div className="wrap ph-grid"><div><Heading as="h1" kicker={kicker} title={title}>{text}</Heading></div>
    <div className="ph-img"><Img id={img} alt={alt} eager w={1400} /></div></div></section>)
}
