const mysql = require('mysql2')

// conexão com o banco
const connection = mysql.createConnection({ // dados de login para conx com o banco de dados
    host: "localhost", // servidor
    user: "root", // usuario
    password: "", // senha
    database: "jogos" // nome do banco 
})

// conecta ao banco
connection.connect((err) => { // verificação da conexão
    if (err) { // caso de erro
        console.error("Erro ao conectar:", err) // apresente a mensagem de erro 
        return 
    }
    console.log("Conectado ao banco de dados MySQL!") // senão retorna a mensagem de conx bem sucedida
})

module.exports = connection