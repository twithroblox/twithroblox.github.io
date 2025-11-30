export interface Paper {
  id: number
  name: string
  completed?: boolean
}

export interface YearData {
  year: number
  papers: Paper[]
  expanded?: boolean
}

export interface Subject {
  id: string
  name: string
  board: string
  years: YearData[]
}

export interface TrackerData {
  subjects: Subject[]
  lastUpdated: string
}
