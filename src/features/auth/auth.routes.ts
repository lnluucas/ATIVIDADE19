import { Router } from 'express'
import { AuthController } from './auth.controller.js'

const authRoutes = Router()
const authController = new AuthController()

authRoutes.post('/login', (req, res) => {
  return authController.login(req, res)
})

export { authRoutes }
