# Frontend de Autenticação com Refresh Token

Este projeto é o frontend de um sistema de autenticação desenvolvido como parte da **Atividade do Recesso** da disciplina de **Programação Web**. O objetivo é implementar uma interface de login e gerenciamento de sessão utilizando **Access Token** e **Refresh Token**, integrando com a API backend fornecida.

## Objetivo da Atividade

Criar um frontend funcional que:
- Realize login utilizando o backend fornecido.
- Implemente a estratégia de **Refresh Token** para renovação automática de sessões.
- Redirecione o usuário para o **Dashboard** após o login.
- Verifique a validade do token no **Dashboard** e, caso expirado, renove-o automaticamente ou redirecione para a tela de login.
- Implemente o **Logout** no **Dashboard**, invalidando a sessão.

## Funcionalidades

1. **Login**:
   - Tela de login estilizada com design moderno e minimalista.
   - Armazenamento de **Access Token** e **Refresh Token** no `localStorage`.
   - Redirecionamento para o **Dashboard** após login bem-sucedido.

2. **Dashboard**:
   - Verificação automática do **Access Token** ao acessar o dashboard.
   - Renovação automática do **Access Token** utilizando o **Refresh Token**.
   - Redirecionamento para a tela de login caso os tokens sejam inválidos ou expirados.
   - Botão de **Logout** para encerrar a sessão.

3. **Logout**:
   - Invalida o **Access Token** e o **Refresh Token** no backend.
   - Remove os tokens do `localStorage`.
   - Redireciona o usuário para a tela de login.

## Tecnologias Utilizadas

- **React**: Biblioteca para construção da interface do usuário.
- **React Router**: Gerenciamento de rotas no frontend.
- **Axios**: Cliente HTTP para comunicação com a API backend.
- **CSS**: Estilização da interface com design moderno e responsivo.

## Estrutura do Projeto

```plaintext
src/
├── components/
│   ├── Login.tsx          # Tela de login
│   ├── Dashboard.tsx      # Tela do dashboard
│   ├── Logout.tsx         # Componente de logout (opcional, comentado)
├── AppRoutes.tsx          # Configuração das rotas do frontend
├── api.ts                 # Configuração do cliente Axios para comunicação com a API
├── index.tsx              # Ponto de entrada do React
└── styles/
    ├── Login.css          # Estilização da tela de login
```

## Fluxo de Autenticação

1. **Login**:
   - O usuário insere suas credenciais (email e senha) na tela de login.
   - O frontend envia uma requisição para o endpoint `/auth/login` do backend.
   - O backend retorna um **Access Token** (curta duração) e um **Refresh Token** (longa duração).
   - Os tokens são armazenados no `localStorage`.

2. **Acesso ao Dashboard**:
   - Ao acessar o dashboard, o frontend verifica a validade do **Access Token**.
   - Caso o token esteja expirado, o frontend utiliza o **Refresh Token** para obter um novo **Access Token**.
   - Se o **Refresh Token** também for inválido ou expirado, o usuário é redirecionado para a tela de login.

3. **Logout**:
   - O usuário pode encerrar a sessão clicando no botão de logout no dashboard.
   - O frontend envia uma requisição para o endpoint `/auth/logout` do backend, invalidando os tokens.
   - Os tokens são removidos do `localStorage` e o usuário é redirecionado para a tela de login.

## Configuração do Ambiente

### Pré-requisitos

- **Node.js** (v14 ou superior)
- **NPM** ou **Yarn**

### Instalação

1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/seu-repositorio.git
   cd frontend
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Inicie o servidor de desenvolvimento:
   ```bash
   npm start
   ```

4. Acesse o frontend em:
   ```
   http://localhost:3000
   ```

## Integração com o Backend

Este frontend foi desenvolvido para integrar com a API backend descrita no projeto **Autenticação Profissional com Fastify + JWT + Redis (Docker)**. Certifique-se de que o backend está rodando antes de iniciar o frontend.

### Endpoints Utilizados

1. **POST /auth/login**:
   - Realiza o login e retorna os tokens.

2. **POST /auth/refresh**:
   - Renova o **Access Token** utilizando o **Refresh Token**.

3. **POST /auth/logout**:
   - Invalida a sessão do usuário.

4. **GET /auth/protected**:
   - Verifica a validade do **Access Token**.

## Estilização

A tela de login foi estilizada com um design moderno e minimalista, utilizando CSS puro. O layout é responsivo e adaptado para diferentes tamanhos de tela.

## Testando o Projeto

1. **Login**:
   - Acesse a tela de login e insira as credenciais fornecidas pelo backend.
   - Verifique se o redirecionamento para o dashboard ocorre corretamente.

2. **Renovação de Token**:
   - Deixe o **Access Token** expirar e verifique se o frontend renova automaticamente o token utilizando o **Refresh Token**.

3. **Logout**:
   - Clique no botão de logout no dashboard e verifique se o usuário é redirecionado para a tela de login.

## Autor

**Jeferson do Nascimento Soares**  
Atividade do Recesso - Programação Web  
18 de Dezembro de 2025

---

## Observações

Este projeto foi desenvolvido como parte de uma atividade prática para consolidar os conceitos de autenticação e gerenciamento de sessões no frontend. Para mais informações, consulte a documentação do backend.

