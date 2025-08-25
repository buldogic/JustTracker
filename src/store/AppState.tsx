import { createContext, ReactNode, useContext, useMemo, useReducer } from 'react'
import { AppData, Issue } from '@/types'
import { loadState, nextId, saveState } from '@/storage'

type Action =
  | { type: 'issue/create'; payload: Omit<Issue, 'id' | 'createdAt' | 'updatedAt'> }
  | { type: 'issue/update'; payload: { id: string; update: Partial<Issue> } }
  | { type: 'issue/move'; payload: { id: string; status: Issue['status'] } }

interface AppStateValue {
  state: AppData
  createIssue: (input: Omit<Issue, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateIssue: (id: string, update: Partial<Issue>) => void
  moveIssue: (id: string, status: Issue['status']) => void
}

function reducer(state: AppData, action: Action): AppData {
  switch (action.type) {
    case 'issue/create': {
      const now = new Date().toISOString()
      const issue: Issue = {
        id: nextId(state),
        ...action.payload,
        createdAt: now,
        updatedAt: now,
      }
      const nextState: AppData = { ...state, issues: [...state.issues, issue] }
      saveState(nextState)
      return nextState
    }
    case 'issue/update': {
      const nextState: AppData = {
        ...state,
        issues: state.issues.map((i) =>
          i.id === action.payload.id ? { ...i, ...action.payload.update, updatedAt: new Date().toISOString() } : i
        ),
      }
      saveState(nextState)
      return nextState
    }
    case 'issue/move': {
      const nextState: AppData = {
        ...state,
        issues: state.issues.map((i) => (i.id === action.payload.id ? { ...i, status: action.payload.status, updatedAt: new Date().toISOString() } : i)),
      }
      saveState(nextState)
      return nextState
    }
    default:
      return state
  }
}

const AppStateContext = createContext<AppStateValue | null>(null)

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState)

  const value = useMemo<AppStateValue>(() => ({
    state,
    createIssue: (input) => dispatch({ type: 'issue/create', payload: input }),
    updateIssue: (id, update) => dispatch({ type: 'issue/update', payload: { id, update } }),
    moveIssue: (id, status) => dispatch({ type: 'issue/move', payload: { id, status } }),
  }), [state])

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}

export function useAppState(): AppStateValue {
  const ctx = useContext(AppStateContext)
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider')
  return ctx
}


