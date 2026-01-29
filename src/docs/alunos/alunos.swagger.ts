/**
 * @openapi
 * /alunos:
 *   post:
 *     tags: [Alunos]
 *     summary: Criar aluno
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, age]
 *             properties:
 *               name:
 *                 type: string
 *                 example: João
 *               age:
 *                 type: number
 *                 example: 20
 *     responses:
 *       201:
 *         description: Aluno criado
 *
 *   get:
 *     tags: [Alunos]
 *     summary: Listar alunos
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de alunos
 *
 * /alunos/{id}:
 *   get:
 *     tags: [Alunos]
 *     summary: Buscar aluno por ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Aluno encontrado
 *       404:
 *         description: Aluno não encontrado
 *
 *   put:
 *     tags: [Alunos]
 *     summary: Atualizar aluno
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Aluno atualizado
 *
 *   delete:
 *     tags: [Alunos]
 *     summary: Deletar aluno
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Aluno removido
 */
export {}
