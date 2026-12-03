
# API REST - Gestão de Estoque

## Sobre o projeto

Este projeto consiste em uma API REST para gerenciamento de produtos de um estoque. A aplicação permite cadastrar, consultar, atualizar e excluir produtos.

## Tecnologias utilizadas

- Java 25
- Spring Boot
- Spring Web
- Spring Data JPA
- Hibernate
- Banco de dados H2
- Maven

## Estrutura do projeto

- **model:** representa a entidade Produto.
- **repository:** responsável pelo acesso ao banco de dados.
- **service:** contém as regras de negócio.
- **controller:** disponibiliza os endpoints da API.

## Entidade Produto

A entidade possui os seguintes campos:

| Campo | Tipo | Descrição |
|---|---|---|
| id | Long | Identificador do produto |
| codigo | String | Código único do produto |
| nome | String | Nome do produto |
| preco | BigDecimal | Preço do produto |
| quantidadeEstoque | Integer | Quantidade disponível |
| categoria | String | Categoria do produto |
| dataCriacao | LocalDateTime | Data de criação |

## Como executar o projeto

### Backend

1. Abra a pasta raiz do projeto no VS Code.
2. No terminal, acesse a pasta do backend:

```powershell
cd backend
```

3. Execute a aplicação:

```powershell
.\mvnw.cmd spring-boot:run
```

A API estará disponível em `http://localhost:8080`.

### Frontend

1. Abra a pasta `frontend`.
2. Execute o arquivo `index.html` utilizando a extensão Live Server do VS Code.
3. A interface será disponibilizada no navegador.

### Persistência

O banco de dados H2 utiliza armazenamento em arquivo, localizado em `backend/data`, permitindo manter os registros mesmo após reiniciar a aplicação.

## Endpoints disponíveis

| Método | Endpoint | Descrição |
|---|---|---|
| GET | /api/produtos | Lista todos os produtos |
| GET | /api/produtos/{id} | Busca produto por ID |
| POST | /api/produtos | Cadastra um produto |
| PUT | /api/produtos/{id} | Atualiza um produto |
| DELETE | /api/produtos/{id} | Exclui um produto |

## Exemplo de cadastro

**POST** `/api/produtos`

```json
{
  "codigo": "PROD005",
  "nome": "Teclado Mecânico",
  "preco": 250.00,
  "quantidadeEstoque": 15,
  "categoria": "Periféricos"
}
```

## Validações e respostas HTTP

- **200 OK:** consulta ou atualização realizada.
- **201 Created:** produto cadastrado.
- **204 No Content:** produto excluído.
- **400 Bad Request:** dados inválidos.
- **404 Not Found:** produto não encontrado.
- **409 Conflict:** código de produto já cadastrado.

## Banco de dados

O projeto utiliza o banco H2 em memória.

Para acessar o console:

```text
http://localhost:8080/h2-console
```

Configurações:

- JDBC URL: `jdbc:h2:mem:estoque`
- User Name: `sa`
- Password: deixar em branco


## Trabalho Prático 2 — API REST Relacional e Interface Gráfica

### Sobre o projeto

Sistema de gestão de estoque desenvolvido com Java e Spring Boot, utilizando uma API REST para realizar operações de cadastro, consulta, atualização e exclusão de produtos.

A aplicação possui uma interface gráfica web desenvolvida com HTML, CSS e JavaScript, que consome os serviços disponibilizados pelo backend.

### Tecnologias utilizadas

- Java 25
- Spring Boot
- Spring Data JPA
- H2 Database
- Maven
- HTML5
- CSS3
- JavaScript
- Fetch API

### Modelagem das entidades

O sistema possui duas entidades relacionadas:

- **Categoria:** armazena o identificador e o nome da categoria.
- **Produto:** armazena código, nome, preço, quantidade em estoque e categoria relacionada.

O relacionamento é do tipo Many-to-One: vários produtos podem pertencer a uma mesma categoria.

### Rotas da API

#### Produtos — `/api/produtos`

| Método | Rota | Operação |
|---|---|---|
| GET | `/api/produtos` | Listar produtos |
| GET | `/api/produtos/{id}` | Buscar produto |
| POST | `/api/produtos` | Cadastrar produto |
| PUT | `/api/produtos/{id}` | Atualizar produto |
| DELETE | `/api/produtos/{id}` | Excluir produto |

#### Categorias — `/api/categorias`

| Método | Rota | Operação |
|---|---|---|
| GET | `/api/categorias` | Listar categorias |
| GET | `/api/categorias/{id}` | Buscar categoria |
| POST | `/api/categorias` | Cadastrar categoria |

### Exemplos de JSON

#### Cadastro de categoria

**Requisição — POST `/api/categorias`**

```json
{
  "nome": "Periféricos"
}
```

**Resposta — HTTP 201 Created**

```json
{
  "id": 1,
  "nome": "Periféricos"
}
```

#### Cadastro de produto

**Requisição — POST `/api/produtos`**

```json
{
  "codigo": "PROD001",
  "nome": "Mouse Logitech",
  "preco": 150.00,
  "quantidadeEstoque": 20,
  "categoria": {
    "id": 1
  }
}
```

**Resposta — HTTP 201 Created**

```json
{
  "id": 1,
  "codigo": "PROD001",
  "nome": "Mouse Logitech",
  "preco": 150.00,
  "quantidadeEstoque": 20,
  "categoria": {
    "id": 1,
    "nome": "Periféricos"
  },
  "dataCriacao": "2026-12-03T15:43:44"
}
```

#### Consulta de produtos

**Requisição — GET `/api/produtos`**

**Resposta — HTTP 200 OK**

Retorna uma lista de produtos, incluindo os dados da categoria relacionada.

### Como executar o projeto

#### Backend

1. Abra a pasta raiz do projeto no VS Code.
2. Execute no terminal:

```bash
./mvnw spring-boot:run
```

No Windows, utilize:

```powershell
.\mvnw.cmd spring-boot:run
```

A API estará disponível em `http://localhost:8080`.

#### Frontend

1. Abra a pasta `frontend`.
2. Execute o arquivo `index.html` utilizando a extensão Live Server do VS Code.
3. A interface será disponibilizada no navegador.

### Persistência

O banco de dados H2 utiliza armazenamento em arquivo, permitindo manter os registros mesmo após reiniciar a aplicação.
