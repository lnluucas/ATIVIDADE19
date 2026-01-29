import { Request, Response } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { prisma } from '../../shared/prisma/prisma.client.js'
import { env } from '../../config/env.js'

export class AuthController {
  login = async (req: Request, res: Response) => {
    const { email, password } = req.body

    // 1️⃣ Buscar usuário pelo e-mail
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) return res.status(401).json({ message: 'E-mail ou senha inválidos' })

    // 2️⃣ Comparar senha
    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) return res.status(401).json({ message: 'E-mail ou senha inválidos' })

    // 3️⃣ Gerar token JWT
    const token = jwt.sign({ sub: user.id }, env.jwtSecret, { expiresIn: '1h' })

    return res.json({ token })
  }
}
