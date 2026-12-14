import { useState } from 'react'
import { EXAMS, YEARS } from './data'
import { Slot } from './ui'
type Ex = keyof typeof EXAMS
export default function AchievementTabs({ compact = false, light = false }: { compact?: boolean; light?: boolean }) {
  const [ex, setEx] = useState<Ex>('WAEC'); const [yr, setYr] = useState(YEARS[0])
  const count = compact ? 3 : 6
  return (
    <div className={`ach ${light ? 'ach-light' : ''}`}>
      <div className="tabs" role="tablist" aria-label="Examination category">
        {(Object.keys(EXAMS) as Ex[]).map(k => <button key={k} role="tab" id={`t-${k}`} aria-selected={ex === k} aria-controls="ach-panel" className={ex === k ? 'on' : ''} onClick={() => setEx(k)}>{k}</button>)}
      </div>
      <div id="ach-panel" role="tabpanel" aria-labelledby={`t-${ex}`}>
        <h3 className="ach-title">{ex}: {EXAMS[ex].full}</h3>
        <p className="lede">{EXAMS[ex].text}</p>
        {!compact && <div className="years" aria-label="Year"><span>Archive year:</span>{YEARS.map(y => <button key={y} className={yr === y ? 'on' : ''} aria-pressed={yr === y} onClick={() => setYr(y)}>{y}</button>)}</div>}
        <div className="hall">
          {Array.from({ length: count }).map((_, i) => (
            <article key={i} className="entry">
              <Slot label="Student photograph to be supplied" />
              <div className="entry-body"><span className="badge">Demonstration result</span>
                <h4>Student name</h4><p className="meta">{ex} · {compact ? 'Year to be supplied' : yr}</p>
                <p>Score or achievement: <em>to be supplied</em></p>
                <p className="note">Actual school records to be supplied.</p></div>
            </article>))}
        </div>
      </div>
    </div>)
}
