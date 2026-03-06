# API de Pedidos - Jitterbit Test

API REST desenvolvida em Node.js para gerenciamento de pedidos, criada para o desafio técnico da Jitterbit.
O projeto permite criar, consultar, atualizar, listar e deletar pedidos armazenados de forma remota.

## Tecnologias utilizadas

* Node.js
* Express
* MongoDB Atlas (Nuvem)
* Mongoose
* Swagger UI

## Instalação

Clone o repositório:

```
git clone https://github.com/FerNegreiro/jitterbit-teste-api.git
```

Entre na pasta do projeto:

```
cd jitterbit-teste-api
```

Instale as dependências:

```
npm install
```

## Configuração do Banco de Dados

Certifique-se de que o MongoDB está rodando localmente na porta padrão:

```
mongodb://localhost:27017
```

O banco utilizado no projeto é:

```
jitterbit_orders
```

## Executando a aplicação

Execute o servidor:

```
node index.js
```

O servidor iniciará na porta:

```
http://localhost:3000
```

## Documentação da API

A documentação interativa da API está disponível através do Swagger:

```
http://localhost:3000/api-docs
```

Através da interface é possível testar todos os endpoints diretamente no navegador.

## Endpoints disponíveis

### Criar pedido

```
POST /order
```

### Buscar pedido por ID

```
GET /order/{orderId}
```

### Listar pedidos

```
GET /order/list
```

### Atualizar pedido

```
PUT /order/{orderId}
```

### Deletar pedido

```
DELETE /order/{orderId}
```

## Estrutura do pedido

Exemplo de JSON para criação de um pedido:

```
{
  "numeroPedido": "12345",
  "valorTotal": 200.5,
  "dataCriacao": "2026-03-06",
  "items": [
    {
      "idItem": "1",
      "quantidadeItem": 2,
      "valorItem": 50
    }
  ]
}
```

## Autor

Fernando Ivo Negreiro da Silva
