import { Issue } from '@/types'

export function IssueCard({ issue, onDragStart }: { issue: Issue; onDragStart?: (id: string) => void }) {
  return (
    <div
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('text/plain', issue.id)
        onDragStart?.(issue.id)
      }}
      style={{
        padding: 8,
        border: '1px solid #3a3a3a',
        borderRadius: 8,
        background: '#2a2a2a',
        marginBottom: 8,
        cursor: 'grab',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <strong>{issue.title}</strong>
        <span style={{ fontSize: 12, opacity: 0.7 }}>{issue.priority.toUpperCase()}</span>
      </div>
      <div style={{ fontSize: 12, opacity: 0.8 }}>{issue.description}</div>
    </div>
  )
}



