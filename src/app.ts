import express from 'express'
import { swaggerUi, swaggerSpec } from './config/swagger.js'

import { userRoutes } from './features/users/user.routes.js'
import { authRoutes } from './features/auth/auth.routes.js'
import { alunoRoutes } from './features/alunos/aluno.routes.js'

const app = express()

app.use(express.json())

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))

app.use('/users', userRoutes)
app.use('/auth', authRoutes)
app.use('/alunos', alunoRoutes)

export { app }
