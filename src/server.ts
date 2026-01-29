import 'dotenv/config'
import { app } from './app.js'
import { env } from './config/env.js'

app.listen(env.port, () => {
  console.log(`
🚀 Servidor rodando na porta ${env.port}!

🌐 Swagger disponível em: http://localhost:${env.port}/docs
Clique ou copie o link no navegador para acessar a documentação interativa.
`)
})
