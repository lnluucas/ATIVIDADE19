import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { env } from '../../config/env.js'

interface TokenPayload {
  sub: string
  email: string
}

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization

  if (!authHeader) {
    return res.status(401).json({
      message: 'Token não informado'
    })
  }

  const [, token] = authHeader.split(' ')

  try {
    const decoded = jwt.verify(token, env.jwtSecret) as TokenPayload

    // anexar usuário na requisição
    req.user = {
      id: decoded.sub,
      email: decoded.email
    }

    return next()
  } catch {
    return res.status(401).json({
      message: 'Token inválido'
    })
  }
}
