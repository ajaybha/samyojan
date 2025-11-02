import { LucideIcon } from 'lucide-react'

export interface Experiment {
  id: number
  name: string
  status: 'Completed' | 'In Progress' | 'Queued' | 'Failed'
  progress: number
  startTime: string
  endTime?: string
  eta?: string
  bindingAffinity?: number
  uniqueness?: number
  saScore?: number
  hits?: number
}

export interface Dataset {
  id: number
  name: string
  type: string
  records: string
  added: string
}

export interface ScoringComponent {
  id: string
  name: string
  icon: LucideIcon
  group: string
  custom?: boolean
  type?: string
}

export interface ComponentInstance {
  id: number
  details: ScoringComponent | undefined
  type: 'scorer' | 'filter'
  weight?: number
  transform?: string
  params?: {
    high?: number
    low?: number
  }
}

export interface Stage {
  id: number
  name: string
  aggregation: string
  steps: number
  components: ComponentInstance[]
}