import { useEffect, useRef } from 'react'
import TypingText from './TypingText'
import CarelessWhisperButton from './CarelessWhisperButton'
import type { Entry } from '../types'
export default function TerminalHistory({ entries, speed, typingDone }: { entries: Entry[]; speed: number; typingDone: () => void }) {
 const history = useRef<HTMLElement>(null)
 const scrollToLatest = () => requestAnimationFrame(() => { if (history.current) history.current.scrollTop = history.current.scrollHeight })
 useEffect(() => { scrollToLatest() }, [entries])
 const handleLastLineDone = () => { scrollToLatest(); setTimeout(scrollToLatest, 30); typingDone() }
 return <section ref={history} className="history" aria-live="polite">{entries.map((e, i) => e.text.startsWith('Age........') ? <div className="age-line" key={e.id}><TypingText entry={e} speed={speed} onDone={i === entries.length - 1 ? handleLastLineDone : undefined}/><CarelessWhisperButton/></div> : <TypingText key={e.id} entry={e} speed={speed} onDone={i === entries.length - 1 ? handleLastLineDone : undefined}/>)}</section>
}
