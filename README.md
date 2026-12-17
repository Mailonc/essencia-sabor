# 🌿 Essência & Sabor by Juh Luiz

> O sabor de viver bem!

![Java](https://img.shields.io/badge/Java-21+-ED8B00?logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?logo=springboot&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-DD0031?logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![H2](https://img.shields.io/badge/Database-H2-blue)
![Status](https://img.shields.io/badge/Status-Em_desenvolvimento-green)

## 📖 Sobre o projeto

O Essência & Sabor by Juh Luiz é um portal
gastronômico Full Stack desenvolvido para compartilhar
receitas saudáveis, práticas e saborosas.

O projeto combina uma interface moderna e responsiva
com uma arquitetura Java e Spring Boot, proporcionando
uma experiência agradável para os usuários.

## ✨ Funcionalidades

- Portal gastronômico responsivo.
- Design Dark Premium verde e dourado.
- Carrossel de receitas.
- Pesquisa por nome, ingrediente ou categoria.
- Cadastro e consulta de receitas.
- Exibição de ingredientes e modo de preparo.
- Tempo de preparo e rendimento.
- Persistência de dados com H2.
- Integração entre frontend e backend.
- Rodapé institucional personalizado.

## 🚀 Tecnologias utilizadas

### Frontend

- Angular
- TypeScript
- HTML5
- CSS3
- Lucide Icons

### Backend

- Java 21+
- Spring Boot
- Spring Data JPA
- Hibernate
- API REST
- Maven

### Banco de dados

- H2 Database

### Ferramentas

- Visual Studio Code
- Git e GitHub
- npm
- Codex

## 🏗️ Arquitetura

    Navegador
        |
        v
    Angular / TypeScript
        |
        v
    API REST / JSON
        |
        v
    Java / Spring Boot
        |
        v
    Spring Data JPA / Hibernate
        |
        v
    Banco de dados H2

O Spring Boot disponibiliza a interface Angular
e a API REST na mesma porta.

## 🎨 Design System

O projeto possui identidade visual própria,
inspirada na gastronomia e na alimentação saudável.

| Elemento | Cor |
|----------|-----|
| Fundo principal | #101411 |
| Verde natural | #9CCC65 |
| Dourado | #D4AF77 |
| Superfícies | #1C241E |
| Bordas | #344238 |

## 📂 Estrutura do projeto

    essencia-sabor/
    ├── docs/
    │   ├── 01-AGENTE.md
    │   ├── 02-PRD.md
    │   ├── 03-SPECS.md
    │   ├── 04-SKILLS.md
    │   └── 05-DESIGN-SYSTEM.md
    ├── frontend/
    ├── public/
    ├── src/
    ├── angular.json
    ├── package.json
    ├── pom.xml
    └── README.md

## ⚙️ Como executar

### Pré-requisitos

- Java 21 ou superior
- Node.js 24
- npm
- Maven

### Instalação e compilação

    npm ci
    npm run build
    mvn package

### Inicialização

    java -jar target/essencia-sabor-1.0.0.jar

Acesse:

http://localhost:8080

## 🔗 API REST

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | /api/receitas | Consultar receitas |
| POST | /api/receitas | Cadastrar receita |

## 🧪 Testes

Execute os testes do backend:

    mvn test

Os testes de integração utilizam H2 em memória.

## 🤖 Inteligência artificial

O projeto prevê a futura integração com Spring AI
para implementação do NutriBot.

O assistente poderá pesquisar receitas e sugerir
preparações com base nos ingredientes disponíveis.

## 📋 Roadmap

- [x] Desenvolvimento do MVP
- [x] Integração Angular e Spring Boot
- [x] Banco de dados H2
- [x] Design System Dark Premium
- [x] Rodapé profissional
- [x] Carrossel gastronômico
- [ ] Validar painel administrativo seguro
- [ ] Upload de fotografias
- [ ] Receitas mais acessadas
- [ ] Compartilhamento em redes sociais
- [ ] Integração com Spring AI
- [ ] Implementação do NutriBot
- [ ] SEO
- [ ] Hospedagem em produção

## 📸 Créditos das imagens

As fotografias locais originais seguem a licença
do Unsplash:

https://unsplash.com/license

- Mesa: https://images.unsplash.com/photo-1476224203421-9ac39bcb3327
- Bolo: https://images.unsplash.com/photo-1578985545062-69928b1d9587
- Salada: https://images.unsplash.com/photo-1512621776951-a57141f2eefd
- Massa: https://images.unsplash.com/photo-1473093295043-cdd812d0e601

## 👨‍💻 Desenvolvimento

**Mailon César Luiz**

Estudante de Engenharia de Software.

Projeto desenvolvido com foco em arquitetura de
software, desenvolvimento Full Stack, integração
de sistemas e boas práticas de programação.

## 🌿 Identidade gastronômica

**Essência & Sabor by Juh Luiz**

Receitas, inspiração e alimentação equilibrada.

**#NutriJuhLuiz**

---

Desenvolvido com dedicação, tecnologia e inovação.

© 2026 Essência & Sabor by Juh Luiz.
