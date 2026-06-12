import express from "express"
// import { prisma } from "./utils/prisma.js"
import { prisma } from "./lib/prisma.ts"

const app = express()
const PORT = 3000
app.use(express.json())
app.get("/", async (req, res) =>{

    const user = await prisma.user.findMany()
    res.json(user)
})

app.post("/acoes", async (req, res) => {
    // Garanta que o valor seja tratado como um número (Float)
    const { nome, codigo, valor } = req.body

    try {
        const acao = await prisma.acao.create({
            data: {
                nome,
                codigo,
                valor: parseFloat(valor) // Boa prática para garantir que vá como Float/Number
            }
        })
        return res.status(201).json(acao) // 201 é o status HTTP ideal para criação
    } catch (error) {
        return res.status(500).json({ error: "Erro ao criar a ação.", detalhe: error.message })
    }
})

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`); // Isso é uma mensagem de log, NÃO um endereço
}); 