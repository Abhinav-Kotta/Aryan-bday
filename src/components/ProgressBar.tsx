export default function ProgressBar({ chapter }: { chapter: number }) {
  return <div className="progress-wrap" aria-label={`Mission progress: ${chapter} of 6`}><span>MISSION PROGRESS</span><div className="progress-boxes">{Array.from({ length: 6 }, (_, i) => <i key={i} className={i < chapter ? 'filled' : ''}>■</i>)}</div><b>{chapter}/6</b></div>
}
