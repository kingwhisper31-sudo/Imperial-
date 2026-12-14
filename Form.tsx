import { FormEvent, useState } from 'react'
export type Field = { name: string; label: string; type: 'text' | 'email' | 'tel' | 'select' | 'textarea'; options?: string[]; required?: boolean }
export default function DemoForm({ fields, submit, success }: { fields: Field[]; submit: string; success: string }) {
  const [vals, setVals] = useState<Record<string, string>>({})
  const [errs, setErrs] = useState<Record<string, string>>({})
  const [done, setDone] = useState(false)
  const check = (f: Field, v = ''): string => {
    v = v.trim()
    if (f.required && !v) return f.type === 'select' ? 'Choose an option' : 'This field is required'
    if (f.type === 'email' && v && !/^\S+@\S+\.\S+$/.test(v)) return 'Enter a valid email address, such as name@example.com'
    if (f.type === 'tel' && v && !/^\+?[\d\s-]{7,16}$/.test(v)) return 'Enter a valid phone number'
    return ''
  }
  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const next: Record<string, string> = {}
    fields.forEach(f => { const m = check(f, vals[f.name]); if (m) next[f.name] = m })
    setErrs(next)
    if (!Object.keys(next).length) setDone(true)
  }
  if (done) return (
    <div className="success" role="status"><h3>Demonstration only</h3><p>{success}</p><button className="btn btn-ghost" onClick={() => { setDone(false); setVals({}) }}>Fill the form again</button></div>)
  return (
    <form onSubmit={onSubmit} noValidate className="form">
      <p className="note">Demonstration form. Nothing you enter is sent anywhere.</p>
      {fields.map(f => {
        const id = `f-${f.name}`, err = errs[f.name]
        const common = { id, name: f.name, value: vals[f.name] ?? '', 'aria-invalid': !!err, 'aria-describedby': err ? id + '-e' : undefined,
          onChange: (e: React.ChangeEvent<HTMLInputElement & HTMLSelectElement & HTMLTextAreaElement>) => setVals({ ...vals, [f.name]: e.target.value }),
          onBlur: () => setErrs({ ...errs, [f.name]: check(f, vals[f.name]) }) }
        return (
          <div key={f.name} className="field"><label htmlFor={id}>{f.label}{f.required && <span aria-hidden> *</span>}</label>
            {f.type === 'select' ? <select {...common}><option value="">Select…</option>{f.options!.map(o => <option key={o}>{o}</option>)}</select>
              : f.type === 'textarea' ? <textarea rows={4} {...common} /> : <input type={f.type} inputMode={f.type === 'tel' ? 'tel' : undefined} {...common} />}
            {err && <span className="err" id={id + '-e'}>{err}</span>}</div>)
      })}
      <button className="btn btn-red" type="submit">{submit}</button>
    </form>)
          }
