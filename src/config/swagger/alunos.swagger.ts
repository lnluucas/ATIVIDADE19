export const alunosSwagger = {
  '/alunos': {
    get: {
      tags: ['Alunos'],
      summary: 'Listar alunos (rota protegida)',
      security: [
        {
          bearerAuth: []
        }
      ],
      responses: {
        200: {
          description: 'Lista de alunos'
        },
        401: {
          description: 'Não autorizado'
        }
      }
    }
  }
}
