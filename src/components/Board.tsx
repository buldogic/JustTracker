import { useMemo, useState } from 'react'
import { useAppState } from '@/store/AppState'
import { Issue, IssueStatus } from '@/types'
import { IssueCard } from './IssueCard'

const COLUMNS: { key: IssueStatus; title: string }[] = [
  { key: 'todo', title: 'Todo' },
  { key: 'in_progress', title: 'In Progress' },
  { key: 'review', title: 'Review' },
  { key: 'done', title: 'Done' },
]

function Column({ title, issues, status, onDropIssue }: { title: string; issues: Issue[]; status: IssueStatus; onDropIssue: (id: string, status: IssueStatus) => void }) {
  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault()
        const id = e.dataTransfer.getData('text/plain')
        if (id) onDropIssue(id, status)
      }}
      style={{
        flex: 1,
        background: '#1f1f1f',
        border: '1px solid #333',
        borderRadius: 10,
        padding: 10,
        minHeight: 300,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <strong>{title}</strong>
        <span style={{ fontSize: 12, opacity: 0.7 }}>{issues.length}</span>
      </div>
      {issues.map((i) => (
        <IssueCard key={i.id} issue={i} />
      ))}
    </div>
  )
}

export default function Board() {
  const { state, moveIssue } = useAppState()
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return state.issues
    return state.issues.filter((i) =>
      i.title.toLowerCase().includes(q) || i.description.toLowerCase().includes(q) || i.tags.some((t) => t.toLowerCase().includes(q))
    )
  }, [state.issues, query])

  const grouped = useMemo(() => {
    const g: Record<IssueStatus, Issue[]> = { todo: [], in_progress: [], review: [], done: [] }
    for (const i of filtered) g[i.status].push(i)
    return g
  }, [filtered])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Поиск по задачам..."
          style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #333', background: '#121212', color: 'inherit', width: 320 }}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {COLUMNS.map((c) => (
          <Column key={c.key} title={c.title} status={c.key} issues={grouped[c.key]} onDropIssue={(id, status) => moveIssue(id, status)} />
        ))}
      </div>
    </div>
  )
}



