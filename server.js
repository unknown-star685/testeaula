const express = require('express') // importar o framework express
const path = require('path') // iumport modulo pach (nativo express) para trabalharmos com caminhos de arquivos
const app = express() // inicia a aplicação / cria o server em si
app.use (express.json()) // habilita para trabalhar com arquivos json
const db = require ("./bd"); // linha de ligação com o script de conexão com o banco de dados

//Visualização da pagina
app.get('/', (req, res) => { // criamos uma rota get para a raiz '/'
    res.sendFile(path.join(__dirname, 'index.html')) // envia o arquivo index.html
})


// a partir daqui começa o CRUD

//Visualização Select
app.get('/jogos', (req, res) => { // crio a rota de visualização para o banco
    db.query("SELECT * FROM jogos", (err, results) => { // seleciono tudo da tabela jogos
        res.json(results) // retorno o resultado json para pagina
    })
})

//Insert
app.post('/jogos', (req, res) => {
    console.log(req.body)
    db.query(
        "INSERT INTO jogos (nome_jogo) VALUES (?)",
        [req.body.nome]
    )
    res.sendStatus(200)
})

//Edit ou Update

app.put('/jogos/:id', (req, res) => {
    db.query(
        "UPDATE jogos SET nome_jogo = ? WHERE id_jogo = ?",
        [req.body.nome, req.params.id]
    )
    res.sendStatus(200)
})

//Delete, Exclusão

app.delete('/jogos/:id', (req, res) => {
    db.query(
        "DELETE FROM jogos WHERE id_jogo = ?",
        [req.params.id]
    )
    res.sendStatus(200)
})


//Rodar o Server
app.listen(3000, () => { // inicia o server na porta 3000
    console.log("Servidor rodando em: http://localhost:3000") // mensagem no terminal 
})