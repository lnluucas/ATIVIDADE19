import { Router } from 'express'
import { UserController } from './user.controller.js'
import { authMiddleware } from '../../shared/middlewares/auth.middleware.js'

const userRoutes = Router()
const userController = new UserController()

userRoutes.post('/', userController.create)
userRoutes.get('/', authMiddleware, userController.index)
userRoutes.get('/:id', authMiddleware, userController.show)
userRoutes.put('/:id', authMiddleware, userController.update)
userRoutes.delete('/:id', authMiddleware, userController.delete)

export { userRoutes }
