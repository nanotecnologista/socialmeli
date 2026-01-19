# Projeto Prático Frontend — SocialMeli

## 🎯 Objetivo

Desenvolver um **Frontend simples em React** para consumir a API **SocialMeli**, aplicando os conhecimentos de: \- JavaScript \- React (componentes, state, hooks) \- Rotas \- Integração com API REST

O foco do frontend é **funcionamento, clareza e integração com o backend**.

---

## 🧱 Tecnologias obrigatórias

* JavaScript (ES6+)

* React

* React Router

* Fetch API **ou** Axios

---

## 📁 Estrutura mínima esperada

src/  
 ├─ pages/  
 ├─ components/  
 ├─ services/  
 │   └─ api.js  
 ├─ App.jsx  
 └─ main.jsx

---

## 👤 Usuário ativo (conceito obrigatório)

* Não existe login.

* Deve existir um **UserSelector** onde o usuário informa:

  * userId

* Esse usuário será considerado o **usuário ativo da aplicação**.

📌 **Observação importante:** \- O **UserSelector deve ficar no menu de navegação**, que permanece **sempre visível**, independentemente da página atual. \- Ao alterar o usuário ativo, **todas as telas devem passar a consumir os dados usando esse novo userId**.

---

## 🧩 Componentes obrigatórios

### 1️⃣ Navigation

* Links para todas as telas

* Sempre visível

### 2️⃣ UserSelector

* Input para informar userId

* Atualiza o usuário ativo

### 3️⃣ PostCard

* Componente para exibir uma publicação

* Usado no feed e promoções

---

## 🖥️ Telas obrigatórias

### 🏠 Home

**Responsabilidades:** \- Exibir usuário ativo \- Exibir menu de navegação

---

### 👥 Quem me segue

**Rota:**

/users/:userId/followers

**Consome:**

GET /users/{userId}/followers/list

**Componentes:** \- Lista simples de seguidores

**Funcionalidades:** \- Visualizar seguidores \- Ordenar por: \- nome asc \- nome desc

---

### ➡️ Quem eu sigo

**Rota:**

/users/:userId/followed

**Consome:**

GET /users/{userId}/followed/list

**Componentes:** \- Lista simples de vendedores

**Funcionalidades:** \- Visualizar vendedores seguidos \- Ordenação alfabética

---

### 📰 Feed de publicações

**Rota:**

/users/:userId/feed

**Consome:**

GET /products/followed/{userId}/list

**Componentes:** \- Lista de PostCard

**Funcionalidades:** \- Visualizar publicações \- Ordenar por: \- data asc \- data desc

---

### ➕ Criar publicação

**Rota:**

/publish

**Consome:**

POST /products/publish

**Componentes:** \- Formulário controlado

**Funcionalidades:** \- Preencher dados do produto \- Enviar publicação \- Exibir sucesso ou erro

---

### 🔥 Produtos em promoção (opcional)

**Rota:**

/users/:userId/promos

**Consome:**

GET /products/promo-pub/list?user\_id={userId}

**Componentes:** \- Lista de PostCard

**Funcionalidades:** \- Visualizar produtos em promoção \- Exibir desconto

---

## 🔌 Integração com API

### services/api.js

* Definir baseURL

* Criar funções para cada endpoint

* Componentes **não** devem chamar fetch diretamente

---

## ✅ Regras obrigatórias

* Componentes funcionais

* Uso de useState e useEffect

* Uso de rotas

* Código organizado e legível

---

## ❌ Não fazer

* Lógica de API espalhada

* Estados globais desnecessários

* Complexidade além do necessário

---

## ⚠️ Observações importantes

* O **design visual é livre** e **não precisa ser robusto ou elaborado**.

* Pode ser algo **simples**, com foco em clareza e funcionamento.

* É **obrigatório** existir um **menu de navegação sempre visível**, permitindo alternar entre as páginas.

* Ao navegar entre as páginas, o frontend deve **se comunicar com o backend** para:

  * ler dados

  * criar dados

  * (quando aplicável) atualizar ou deletar dados

O objetivo é validar a integração contínua entre **Frontend ↔ Backend**, e não apenas telas estáticas.

---

## 📦 Entrega

* Repositório com frontend funcionando

* README (opcional) com:

  * como rodar o projeto

  * endpoints utilizados

---

## 🧠 Dica final

Pense sempre no fluxo:

**Usuário → Ação → API → Resposta → Estado → Tela**

Se esse fluxo estiver claro e funcionando, o objetivo do frontend foi atingido.