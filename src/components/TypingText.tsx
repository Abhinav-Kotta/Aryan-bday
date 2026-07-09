import { useEffect, useState } from 'react'
import type { Entry } from '../types'
export default function TypingText({ entry, speed, onDone }: { entry: Entry; speed: number; onDone?: () => void }) {
 const [visible, setVisible] = useState(entry.instant ? entry.text.length : 0)
 useEffect(() => { setVisible(entry.instant ? entry.text.length : 0); if (entry.instant) { onDone?.(); return } const start = setTimeout(() => { let i = 0; const id = setInterval(() => { i++; setVisible(i); if (i >= entry.text.length) { clearInterval(id); onDone?.() } }, speed); return () => clearInterval(id) }, entry.delay ?? 0); return () => clearTimeout(start) }, [entry.id])
 return <div className={`line ${entry.tone ?? 'primary'}`}>{entry.text.slice(0, visible)}</div>
}
