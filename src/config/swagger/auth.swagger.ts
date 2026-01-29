export const authSwagger = {
  '/auth/login': {
    post: {
      tags: ['Auth'],
      summary: 'Login do usuário',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              properties: {
                email: { type: 'string' },
                password: { type: 'string' }
              }
            }
          }
        }
      },
      responses: {
        200: {
          description: 'Retorna token JWT'
        },
        401: {
          description: 'Credenciais inválidas'
        }
      }
    }
  }
}
