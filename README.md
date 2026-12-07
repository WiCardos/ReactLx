# ReactLx — Formação React

Aplicação desenvolvida em **React** com **Vite**, **React Router DOM** e **Bootstrap**, reunindo exercícios práticos de componentes, props, estado, listas dinâmicas, autenticação e gestão de prendas de Natal.

## Funcionalidades Principais

- **Layout Master (`FrontOffice`)**: Navegação persistente (`Navbar`) e rodapé (`Footer`) partilhados entre páginas.
- **Prendas de Natal (`/prendas` e `/prendas/:id`)**:
  - Filtragem dinâmica por responsável através de separadores interativos (`ResponsavelTabs`).
  - Renderização de listas com `.map()` e chaves (`key`) únicas a partir de `src/data/prendasNatal.js`.
  - Página de detalhe dinâmica (`/prendas/:id`) com informações completas de cada prenda e tratamento de estados vazios/erro.
- **Componentes e Props (`/componentes`)**: Exemplos de reutilização de componentes (`CourseGoal`, `MainGoal`, `Card`) e passagem de dados via props.
- **Estado e Interatividade (`/interatividade`)**: Gestão de estado local com `useState` (contador, `Discount` e `Delete`).
- **Listas Dinâmicas (`/listas`)**: Renderização de coleções de dados (`CORE_CONCEPTS` e `listaCompras`) em grelha responsiva.
- **Registo & Login (`/auth`)**: Formulário de autenticação e estrutura preparada para registo de utilizadores.
- **Cursos (`/courses` e `/course-detail/:name`)**: Listagem e detalhe dinâmico de cursos.

## Estrutura de Pastas (`src/`)

```text
src/
├── components/
│   ├── cards/          # CardBox, ComponentCard e estilos
│   ├── layouts/        # FrontOffice (Navbar + Outlet + Footer)
│   ├── prendas/        # ResponsavelTabs, PrendaItem
│   └── ...             # Card, CourseGoal, MainGoal, Discount, Delete, Login, etc.
├── data/
│   ├── coreConcepts.js # Conceitos base de React
│   ├── ourData.js      # Dados de apoio aos exercícios
│   └── prendasNatal.js # Lista de prendas e responsáveis da turma
├── pages/
│   ├── prendasNatal/   # PrendasNatalPage e PrendaDetailPage
│   ├── AuthPage.jsx
│   ├── ComponentesPage.jsx
│   ├── ContentPage.jsx
│   ├── CourseDetail.jsx
│   ├── CoursesList.jsx
│   ├── ErrorPage.jsx
│   ├── Homepage.jsx
│   ├── InteratividadePage.jsx
│   └── ListasPage.jsx
├── App.jsx             # Configuração de rotas (createBrowserRouter)
└── main.jsx            # Ponto de entrada da aplicação
```

## Tecnologias Utilizadas

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [React Router DOM](https://reactrouter.com/)
- [Bootstrap 5](https://getbootstrap.com/)

## Como Executar o Projeto

1. **Instalar dependências:**
   ```bash
   npm install
   ```

2. **Iniciar o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

3. **Abrir no navegador:**
   Aceder ao endereço indicado no terminal (por norma `http://localhost:5173`).