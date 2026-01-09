import express from 'express'

const app = express()

app.get('/api',(request, response)  => {response.send('Bem vindo à minha primeira api com node')})

app.get('/api/usuarios',(request, response)  => {response.send('listagem de usuários')})


app.listen(9000, () => {
    console.log('Servidor rodando na porta 9000')
})

