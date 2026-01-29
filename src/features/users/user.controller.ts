import { Request, Response } from 'express'
import { prisma } from '../../shared/prisma/prisma.client.js'
import bcrypt from 'bcryptjs'

export class UserController {
  // Criar usuário
  create = async (req: Request, res: Response) => {
    try {
      const { name, email, password } = req.body

      // Hash da senha
      const hashedPassword = await bcrypt.hash(password, 10)

      const user = await prisma.user.create({
        data: {
          name,
          email,
          password: hashedPassword
        }
      })

      return res.status(201).json({
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt
      })
    } catch (error: any) {
      return res.status(500).json({ message: error.message })
    }
  }

  // Listar todos usuários
  index = async (_req: Request, res: Response) => {
    try {
      const users = await prisma.user.findMany({
        select: {
          id: true,
          name: true,
          email: true,
          createdAt: true
        }
      })
      return res.json(users)
    } catch (error: any) {
      return res.status(500).json({ message: error.message })
    }
  }

  // Buscar usuário por ID
  show = async (req: Request, res: Response) => {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id

      if (!id) return res.status(400).json({ message: 'ID inválido' })

      const user = await prisma.user.findUnique({
        where: { id }
      })

      if (!user) return res.status(404).json({ message: 'Usuário não encontrado' })

      return res.json({
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt
      })
    } catch (error: any) {
      return res.status(500).json({ message: error.message })
    }
  }

  // Atualizar usuário
  update = async (req: Request, res: Response) => {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id
      if (!id) return res.status(400).json({ message: 'ID inválido' })

      const { name, email } = req.body

      const user = await prisma.user.update({
        where: { id },
        data: { name, email }
      })

      return res.json(user)
    } catch (error: any) {
      return res.status(500).json({ message: error.message })
    }
  }

  // Deletar usuário
  delete = async (req: Request, res: Response) => {
    try {
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id
      if (!id) return res.status(400).json({ message: 'ID inválido' })

      await prisma.user.delete({
        where: { id }
      })

      return res.status(204).send()
    } catch (error: any) {
      return res.status(500).json({ message: error.message })
    }
  }
}
