# Especificações Técnicas

## Entidade Receita
- id: Long
- titulo: String
- descricao: String
- categoria: String
- ingredientes: String
- modoPreparo: String
- tempoPreparo: Integer
- rendimento: Integer
- imagemUrl: String

## API REST
- GET /api/receitas
- GET /api/receitas/{id}
- GET /api/receitas?busca=bolo
- POST /api/receitas

## Arquitetura
Backend: Controller, Service, Repository, Entity e DTO.
Frontend: Angular, componentes, serviços e rotas.
Banco: H2.
