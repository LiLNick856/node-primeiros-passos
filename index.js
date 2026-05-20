const express = require('express')
//importando  o modulo express, que e o framework para criar APIs
const app = express()
//criando um instancia do express para configurar nossa api
const port = 3000
//definindo porta do servidor local 
app.get('/', (req, res) => {
  res.send('Hello World!')
})
// define um endpoint em "/"
app.get('/ping',(reg,res) => {
    res.send("ola mundao")
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
//inicia o servidor na porta 3000
// aqui nos criamos um APIs que importa o express que e o fremework 
// que depois hospeda esse servidor no local host 3000
//e que quando a pessoa entra no host 3000 normal aparexe "hello word"
//so que tbm criamos outra se a pessoa entra no host 3000/ping ela recebe um ola mundao 
