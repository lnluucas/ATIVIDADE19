import { Request, Response } from 'express'
import {
  createAluno,
  findAllAlunos,
  findAlunoById,
  updateAluno,
  deleteAluno
} from './aluno.repository.js'

export class AlunoController {
  index(_req: Request, res: Response) {
    return res.json(findAllAlunos())
  }

  show(req: Request, res: Response) {
    const id = req.params.id as string

    const aluno = findAlunoById(id)
    if (!aluno) {
      return res.status(404).json({ message: 'Aluno não encontrado' })
    }

    return res.json(aluno)
  }

  create(req: Request, res: Response) {
    const { name, age } = req.body

    const aluno = createAluno({ name, age })

    return res.status(201).json(aluno)
  }

  update(req: Request, res: Response) {
    const id = req.params.id as string

    const aluno = updateAluno(id, req.body)
    if (!aluno) {
      return res.status(404).json({ message: 'Aluno não encontrado' })
    }

    return res.json(aluno)
  }

  delete(req: Request, res: Response) {
    const id = req.params.id as string

    const removed = deleteAluno(id)
    if (!removed) {
      return res.status(404).json({ message: 'Aluno não encontrado' })
    }

    return res.status(204).send()
  }
}
