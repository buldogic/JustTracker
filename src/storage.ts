import { AppData, Issue, IssuePriority, IssueStatus, Project, User } from './types'

const STORAGE_KEY = 'jt_state_v1'

function makeId(num: number): string {
  return String(num)
}

function seedData(): AppData {
  const users: User[] = [
    { id: '1', name: 'Андрей' },
    { id: '2', name: 'Мария' },
  ]

  const projects: Project[] = [
    { id: '1', key: 'JT', name: 'JustTracker' },
  ]

  const now = new Date().toISOString()
  const issues: Issue[] = [
    {
      id: '1',
      projectId: '1',
      title: 'Настроить проект',
      description: 'Vite + React + TS, базовая структура',
      status: 'todo',
      priority: 'medium',
      assigneeId: '1',
      tags: ['setup'],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: '2',
      projectId: '1',
      title: 'Сделать борду',
      description: 'Колонки: Todo / In Progress / Review / Done',
      status: 'in_progress',
      priority: 'high',
      assigneeId: '2',
      tags: ['board'],
      createdAt: now,
      updatedAt: now,
    },
  ]

  return { users, projects, issues, nextNumericId: 3 }
}

export function loadState(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return seedData()
    const parsed: AppData = JSON.parse(raw)
    return parsed
  } catch {
    return seedData()
  }
}

export function saveState(state: AppData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function nextId(state: AppData): string {
  const id = makeId(state.nextNumericId)
  state.nextNumericId += 1
  return id
}



