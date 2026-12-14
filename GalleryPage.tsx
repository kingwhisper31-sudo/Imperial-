import Gallery from './Gallery'
import { Heading } from './ui'
import { usePageMeta } from './lib'
export default function GalleryPage() {
  usePageMeta('Gallery', 'Photo gallery for Imperial International College: campus, academics, student life, sports, culture, events, graduation and boarding.')
  return (<section className="sec wrap"><Heading as="h1" kicker="Gallery" title="Life at Imperial">Illustrative photographs shown as a demonstration. Real school photography will replace them.</Heading><Gallery /></section>)
}
