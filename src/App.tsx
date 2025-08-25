import './App.css'
import { AppStateProvider } from '@/store/AppState'
import Header from '@/components/Header'
import IssueForm from '@/components/IssueForm'
import Board from '@/components/Board'

export default function App() {
  return (
    <AppStateProvider>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: 16 }}>
        <Header />
        <IssueForm />
        <Board />
      </div>
    </AppStateProvider>
  )
}
