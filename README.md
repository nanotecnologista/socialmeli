## SocialMeli — Frontend (Dashboard Social Commerce)

Frontend em **React + Vite + TypeScript** para o desafio SocialMeli (Social Commerce Dashboard).

- **Backend (API)**: ver `desafio/README.md` e `desafio/API_DOCUMENTATION.md`
- **Porta do frontend (dev)**: `http://localhost:3000`
- **Porta do backend**: `http://localhost:8080`

---

## Como rodar

### Pré-requisitos

- Node.js (recomendado 18+)
- Backend SocialMeli rodando em `http://localhost:8080`

### Instalar e executar

```bash
npm install
npm run dev
```

### Build/preview (produção local)

```bash
npm run build
npm run preview
```

> O Vite já está configurado com proxy para `/auth`, `/users`, `/products`, `/categories` e `/api` (ver `vite.config.ts`).

---

## Rotas (React Router)

### Públicas

- `/login`
- `/signup`

### Protegidas (precisa estar logado)

- `/dashboard`
- `/feed`
- `/network`
- `/discover-sellers`
- `/settings`
- `/profile/:sellerId`
- `/product` (aberta via navegação com `location.state`)

### Protegidas por role SELLER

- `/create`
- `/promotions`

---

## Autenticação (X-user-id)

O backend usa autenticação via header customizado:

```http
X-user-id: {userId}
```

No frontend:

- A sessão é persistida em `sessionStorage` (chave: `socialmeli.session.v1`)
- O client HTTP (`src/services/http.ts`) injeta automaticamente `X-user-id` em **todas** as requisições quando há sessão
- No logout, a sessão é limpa e o header deixa de ser enviado

---

## Endpoints usados pelo frontend (visão geral)

- **Auth**: `POST /auth/login`, `POST /auth/register`
- **Sessão/usuário**: `GET /users/me`
- **Ativar seller**: `POST /users/{id}/activate-seller`
- **Rede**: follow/unfollow + listas de seguidores/seguidos
- **Descobrir vendedores (paginado)**: `GET /users/sellers?exclude_followed_by={id}&page=0&size=10`
- **Perfil de vendedor (paginado)**: `GET /users/sellers/{id}?page=0&size=10` (retorna posts ativos últimos 14 dias + contadores)
- **Produtos (seller)**: `GET /products/me/list`, `GET /products/posts/count?user_id={id}`
- **Categorias**: backend do desafio usa `GET /api/v1/categories` (ver `src/services/categories.ts`)
- **Publicação**: criar produto primeiro (`POST /products`) e depois publicar (`POST /products/publish` ou `POST /products/promo-pub`)

---

## Estrutura (principais pastas)

- `src/components/`: telas e componentes (Dashboard/Feed/Network/Profile/etc.)
- `src/services/`: client HTTP + wrappers dos endpoints
- `types.ts`: tipos compartilhados (AuthUser, roles, rotas)
- `desafio/`: documentação do desafio e da API

---

## Estilos (Tailwind)

Atualmente o projeto carrega Tailwind via **CDN** no `index.html` (útil para desenvolvimento rápido).

> Observação: o console pode mostrar o warning `cdn.tailwindcss.com should not be used in production`.  
> Para produção, o recomendado é migrar para Tailwind via PostCSS/CLI.
