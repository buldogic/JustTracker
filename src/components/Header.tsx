import { useMemo } from 'react'
import { useAppState } from '@/store/AppState'

export default function Header() {
  const { state } = useAppState()
  const project = useMemo(() => state.projects[0], [state.projects])

  return (
    <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: '1px solid #333' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <strong>{project?.name ?? 'Project'}</strong>
        <span style={{ opacity: 0.7 }}>[{project?.key ?? 'PRJ'}]</span>
      </div>
      <div style={{ opacity: 0.75 }}>Issues: {state.issues.length}</div>
    </header>
  )
}



