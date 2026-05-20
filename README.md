Descrição
Uma API minimalista e enxuta desenvolvida em Node.js e Express. 
O projeto segue uma programação simples e direta, ideal para demonstrar o funcionamento básico de rotas locais e inicialização de servidores.

#  Plataforma Node - API Mínima com Express

Este projeto consiste em uma API básica e extremamente leve desenvolvida em **Node.js** utilizando o framework **Express**. O objetivo principal é demonstrar a criação de um servidor local, configuração de portas e a definição de rotas/endpoints simples.

##  Tecnologias Utilizadas

* **Node.js:** Ambiente de execução JavaScript no lado do servidor.
* **Express (v5.2.1):** Framework minimalista para gerenciamento de rotas e servidores HTTP.

##  Rotas Configuradas

A API responde localmente na porta `3000` e possui dois endpoints configurados:

* `GET /` : Rota principal que retorna a mensagem padrão `"Hello World!"`.
* `GET /ping` : Rota de teste que retorna a mensagem `"ola mundao"`.

##  Estrutura de Arquivos

```text
├── index.js          # Código principal do servidor e configuração das rotas
├── package.json      # Manifest do projeto (metadados e dependências)
└── package-lock.json # Histórico exato das versões de dependências instaladas



Como Executar o Projeto
Certifique-se de ter o Node.js instalado em sua máquina antes de seguir os passos abaixo:

Clone ou baixe os arquivos do projeto para uma pasta.

Abra o terminal/prompt de comando nesta pasta.

Instale as dependências necessárias executando:

Bash
npm install
Inicie o servidor com o comando:

Bash
node index.js
(Ou npm start caso tenha adicionado o script no package.json)

O terminal exibirá a mensagem: Example app listening on port 3000.

 Testando no Navegador
Com o servidor rodando, abra o seu navegador e acesse:

Para ver o Hello World: http://localhost:3000/

Para ver o Olá Mundão: http://localhost:3000/ping

Projeto desenvolvido com uma abordagem de programação simples e direta para fins de aprendizado em infraestrutura de APIs.
