export const usersSwagger = {
  '/users': {
    post: {
      tags: ['Users'],
      summary: 'Criar usuário',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              properties: {
                name: { type: 'string' },
                email: { type: 'string' },
                password: { type: 'string' }
              }
            }
          }
        }
      },
      responses: {
        201: {
          description: 'Usuário criado com sucesso'
        },
        400: {
          description: 'Usuário já existe'
        }
      }
    }
  }
}
