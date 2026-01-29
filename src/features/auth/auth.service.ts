import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { UserService } from '../users/user.service.js'
import { env } from '../../config/env.js'

const userService = new UserService()

export class AuthService {
  async login(email: string, password: string) {
    const user = userService.findByEmail(email)

    if (!user) {
      throw new Error('E-mail ou senha inválidos')
    }

    const passwordMatch = await bcrypt.compare(password, user.password)

    if (!passwordMatch) {
      throw new Error('E-mail ou senha inválidos')
    }

    const token = jwt.sign(
      {
        sub: user.id,
        email: user.email
      },
      env.jwtSecret,
      {
        expiresIn: '1h'
      }
    )

    return {
      token
    }
  }
}
