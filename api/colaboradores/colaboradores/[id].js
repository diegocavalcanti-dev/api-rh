import fs from 'fs'
import path from 'path'

export default function handler(req, res) {
  const {
    query: { id }
  } = req

  try {
    const filePath = path.join(process.cwd(), 'api', 'colaboradores', 'colaboradores.json')
    const jsonData = fs.readFileSync(filePath, 'utf8')
    const colaboradores = JSON.parse(jsonData)

    const colaborador = colaboradores.find(r => r.id === Number(id))

    if (!colaborador) {
      res.status(404).json({ error: 'Colaborador não encontrado' })
    } else {
      res.status(200).json(colaborador)
    }
  } catch (error) {
    res.status(500).json({ error: 'Erro ao carregar o colaborador.' })
  }
}
