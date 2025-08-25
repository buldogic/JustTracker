export type IssueStatus = 'todo' | 'in_progress' | 'review' | 'done'

export type IssuePriority = 'low' | 'medium' | 'high' | 'critical'

export interface User {
  id: string
  name: string
}

export interface Project {
  id: string
  key: string
  name: string
}

export interface Issue {
  id: string
  projectId: string
  title: string
  description: string
  status: IssueStatus
  priority: IssuePriority
  assigneeId?: string
  tags: string[]
  createdAt: string
  updatedAt: string
}

export interface AppData {
  users: User[]
  projects: Project[]
  issues: Issue[]
  nextNumericId: number
}



