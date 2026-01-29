import bcrypt from 'bcryptjs'
import { randomUUID } from 'crypto'
import { User } from './user.model.js'

const users: User[] = []

export class UserService {
  async create(name: string, email: string, password: string): Promise<User> {
    const userExists = users.find(user => user.email === email)

    if (userExists) {
      throw new Error('Usuário já existe')
    }

    // 🔐 Criptografar senha (com salt)
    const hashedPassword = await bcrypt.hash(password, 10)

    const user: User = {
      id: randomUUID(),
      name,
      email,
      password: hashedPassword
    }

    users.push(user)

    return user
  }

  findByEmail(email: string): User | undefined {
    return users.find(user => user.email === email)
  }
}
