import { usersSwagger } from './users.swagger.js'
import { authSwagger } from './auth.swagger.js'
import { alunosSwagger } from './alunos.swagger.js'

export const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: 'API de Alunos',
    version: '1.0.0',
    description: 'API com JWT, bcrypt e middleware'
  },
  servers: [
    {
      url: 'http://localhost:3000'
    }
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT'
      }
    }
  },
  paths: {
    ...usersSwagger,
    ...authSwagger,
    ...alunosSwagger
  }
}
