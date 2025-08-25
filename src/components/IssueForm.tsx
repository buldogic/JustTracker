import { FormEvent, useMemo, useState } from 'react'
import { useAppState } from '@/store/AppState'
import { IssuePriority, IssueStatus } from '@/types'

const PRIORITIES: IssuePriority[] = ['low', 'medium', 'high', 'critical']
const STATUSES: IssueStatus[] = ['todo', 'in_progress', 'review', 'done']

export default function IssueForm() {
  const { state, createIssue } = useAppState()
  const project = useMemo(() => state.projects[0], [state.projects])

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<IssuePriority>('medium')
  const [status, setStatus] = useState<IssueStatus>('todo')
  const [assigneeId, setAssigneeId] = useState<string>('')
  const [tags, setTags] = useState<string>('')

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    createIssue({
      projectId: project?.id ?? '1',
      title: title.trim(),
      description: description.trim(),
      status,
      priority,
      assigneeId: assigneeId || undefined,
      tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
    })
    setTitle('')
    setDescription('')
    setPriority('medium')
    setStatus('todo')
    setAssigneeId('')
    setTags('')
  }

  return (
    <form onSubmit={onSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr auto', gap: 8, alignItems: 'end' }}>
      <div>
        <label style={{ display: 'block', fontSize: 12, opacity: 0.7 }}>Заголовок</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Новая задача" style={{ width: '100%', padding: '8px 10px', borderRadius: 8, border: '1px solid #333', background: '#121212', color: 'inherit' }} />
      </div>
      <div>
        <label style={{ display: 'block', fontSize: 12, opacity: 0.7 }}>Описание</label>
        <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Короткое описание" style={{ width: '100%', padding: '8px 10px', borderRadius: 8, border: '1px solid #333', background: '#121212', color: 'inherit' }} />
      </div>
      <div>
        <label style={{ display: 'block', fontSize: 12, opacity: 0.7 }}>Приоритет</label>
        <select value={priority} onChange={(e) => setPriority(e.target.value as IssuePriority)} style={{ width: '100%', padding: '8px 10px', borderRadius: 8, border: '1px solid #333', background: '#121212', color: 'inherit' }}>
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>
      <div>
        <label style={{ display: 'block', fontSize: 12, opacity: 0.7 }}>Статус</label>
        <select value={status} onChange={(e) => setStatus(e.target.value as IssueStatus)} style={{ width: '100%', padding: '8px 10px', borderRadius: 8, border: '1px solid #333', background: '#121212', color: 'inherit' }}>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>
      <div>
        <label style={{ display: 'block', fontSize: 12, opacity: 0.7 }}>Исполнитель</label>
        <select value={assigneeId} onChange={(e) => setAssigneeId(e.target.value)} style={{ width: '100%', padding: '8px 10px', borderRadius: 8, border: '1px solid #333', background: '#121212', color: 'inherit' }}>
          <option value="">—</option>
          {state.users.map((u) => (
            <option key={u.id} value={u.id}>{u.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label style={{ display: 'block', fontSize: 12, opacity: 0.7 }}>Теги (через запятую)</label>
        <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="setup, ui" style={{ width: '100%', padding: '8px 10px', borderRadius: 8, border: '1px solid #333', background: '#121212', color: 'inherit' }} />
      </div>
      <button type="submit" style={{ padding: '10px 14px' }}>Создать</button>
    </form>
  )
}



