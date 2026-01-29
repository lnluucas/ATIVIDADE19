import { Router } from 'express'
import { AlunoController } from './aluno.controller.js'
import { authMiddleware } from '../../shared/middlewares/auth.middleware.js'

const alunoRoutes = Router()
const alunoController = new AlunoController()

alunoRoutes.use(authMiddleware)

alunoRoutes.get('/', (req, res) => alunoController.index(req, res))
alunoRoutes.get('/:id', (req, res) => alunoController.show(req, res))
alunoRoutes.post('/', (req, res) => alunoController.create(req, res))
alunoRoutes.put('/:id', (req, res) => alunoController.update(req, res))
alunoRoutes.delete('/:id', (req, res) => alunoController.delete(req, res))

export { alunoRoutes }
