import { randomUUID } from 'crypto'

export interface User {
  id: string
  name: string
  email: string
  password: string
}

export const users: User[] = []

export function createUser(data: Omit<User, 'id'>): User {
  const user = {
    id: randomUUID(),
    ...data
  }

  users.push(user)
  return user
}

export function findAllUsers(): User[] {
  return users
}

export function findUserById(id: string): User | undefined {
  return users.find(user => user.id === id)
}

export function updateUser(
  id: string,
  data: Partial<Omit<User, 'id'>>
): User | null {
  const user = findUserById(id)
  if (!user) return null

  Object.assign(user, data)
  return user
}

export function deleteUser(id: string): boolean {
  const index = users.findIndex(user => user.id === id)
  if (index === -1) return false

  users.splice(index, 1)
  return true
}
