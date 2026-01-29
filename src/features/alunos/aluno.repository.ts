import { randomUUID } from 'crypto'

export interface Aluno {
  id: string
  name: string
  age: number
}

export const alunos: Aluno[] = []

export function createAluno(data: Omit<Aluno, 'id'>): Aluno {
  const aluno = {
    id: randomUUID(),
    ...data
  }

  alunos.push(aluno)
  return aluno
}

export function findAllAlunos(): Aluno[] {
  return alunos
}

export function findAlunoById(id: string): Aluno | undefined {
  return alunos.find(aluno => aluno.id === id)
}

export function updateAluno(
  id: string,
  data: Partial<Omit<Aluno, 'id'>>
): Aluno | null {
  const aluno = findAlunoById(id)
  if (!aluno) return null

  Object.assign(aluno, data)
  return aluno
}

export function deleteAluno(id: string): boolean {
  const index = alunos.findIndex(aluno => aluno.id === id)
  if (index === -1) return false

  alunos.splice(index, 1)
  return true
}
