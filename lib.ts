import { useEffect } from 'react'
export function usePageMeta(title: string, desc: string) {
  useEffect(() => {
    document.title = `${title} | Imperial International College`
    const set = (s: string, v: string) => document.querySelector(s)?.setAttribute('content', v)
    set('meta[name=description]', desc); set('meta[property="og:title"]', title); set('meta[property="og:description"]', desc)
  }, [title, desc])
}
