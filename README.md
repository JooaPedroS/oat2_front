# EcoApp

Aplicação web desenvolvida em Angular para organizar o descarte de materiais recicláveis. O sistema permite cadastrar itens, acompanhar as coletas, definir metas semanais e visualizar o progresso por meio de gráficos.

Projeto desenvolvido para a disciplina de Desenvolvimento Front-end (OAT: Aplicação Web de Sustentabilidade).

## Equipe

| Nome | GitHub |
|---|---|
| João Pedro S. | [@JooaPedroS](https://github.com/JooaPedroS) |
| João Victor Alves Coelho | [@JoaoVictorAlvesCoelho ](https://github.com/JoaoVictorAlvesCoelho) |

## Sobre o projeto

Muitas pessoas têm dúvidas sobre como separar e descartar materiais recicláveis. Além disso, nem sempre acompanham a quantidade de lixo que conseguem destinar corretamente.

O EcoApp foi criado para facilitar esse processo. Nele, o usuário pode cadastrar os materiais, marcar os itens que já foram depositados e acompanhar seu desempenho ao longo das semanas e dos meses.

O projeto também apresenta categorias com cores e dicas para ajudar na identificação dos materiais.

**ODS relacionados:**
- ODS 11 – Cidades e comunidades sustentáveis.
- ODS 12 – Consumo e produção responsáveis.
- ODS 13 – Ação contra a mudança do clima.

## Funcionalidades

- **Cadastro de itens:** adicionar, concluir e remover materiais da lista.
- **Categorias:** separação por papel, plástico, vidro, metal, madeira, eletrônicos e óleo, com cores para cada tipo.
- **Meta semanal:** escolher uma meta de 5, 10, 20 ou 30 itens e acompanhar o progresso.
- **Perfil:** visualizar gráficos com os itens depositados por categoria, comparação entre semanas e histórico dos últimos seis meses.
- **Alertas:** mensagens de confirmação e avisos utilizando SweetAlert2.
- **Sair da conta:** opção para apagar os dados armazenados no navegador, mediante confirmação.
- **Página Sobre:** informações sobre o projeto e seus integrantes.

## Requisitos da atividade

| Requisito | Implementação |
|---|---|
| Lista utilizando `@for` | `pages/lixo` e `components/lixo/item-list` |
| Adicionar, concluir e remover itens | `item-form` e `pages/lixo` |
| Componentes com `input()` e `output()` | `item-form`, `item-list` e `meta-card` |
| Service para gerenciamento da lista | `services/item.service.ts` |
| Persistência com `localStorage` | `item.service.ts` |
| Navegação entre páginas | Angular Router (`/perfil`, `/sobre` e outras rotas) |
| Diferencial criativo | Meta semanal e gráficos de evolução |

## Armazenamento dos dados

O EcoApp utiliza o `localStorage` do navegador para salvar os dados, permitindo que as informações continuem disponíveis mesmo depois de atualizar ou fechar a página.

O funcionamento é dividido em algumas partes:

1. **Salvar itens:** quando um item é adicionado, concluído ou removido, o service atualiza os dados no `localStorage` utilizando `JSON.stringify`.
2. **Carregar itens:** ao iniciar a aplicação, os dados são recuperados com `JSON.parse`. Caso não existam dados salvos ou ocorra algum problema na leitura, uma lista inicial é utilizada.
3. **Meta semanal:** a meta escolhida também fica salva no navegador, com valor padrão de 10 itens.
4. **Histórico:** ao concluir um item, a data é registrada na propriedade `depositadoEm`, utilizada nos cálculos das metas e dos gráficos.
5. **Remoção:** itens ainda não depositados são excluídos. Já os depositados ficam ocultos da lista (`visivel: false`), mantendo seus registros no histórico.
6. **Sair da conta:** após a confirmação do usuário, os dados armazenados são apagados com `localStorage.clear()`.

## Tecnologias utilizadas

- Angular
- TypeScript
- Angular Signals
- Angular Router
- HTML e CSS
- Bootstrap
- Font Awesome
- SweetAlert2
- localStorage

## Como executar o projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) (versão LTS)
- Angular CLI

Caso ainda não tenha o Angular CLI instalado:

```bash
npm install -g @angular/cli
```

### Instalação

Clone o repositório:

```bash
git clone https://github.com/JooaPedroS/oat2_front.git
```

Entre na pasta do projeto:

```bash
cd oat2_front
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor:

```bash
ng serve
```

Depois, acesse no navegador:

```text
http://localhost:4200
```

### Gerar versão de produção

Para gerar a versão final do projeto:

```bash
ng build
```

## Estrutura de pastas

```text
src/app/
├── pages/
│   ├── lixo/              # Página principal
│   └── perfil/            # Perfil e gráficos
│   └── not-found/         # Erro 404
│
├── components/
│   └── lixo/
│       ├── item-form/     # Cadastro de itens
│       ├── item-list/     # Lista de materiais
│       └── meta-card/     # Meta semanal
│   └── header/            # Navegador 
│
├── core/
│   └── user.guard.ts      # Middleware para Cadastro
│
└── services/
    ├── item.service.ts       # Itens e metas
    ├── user.service.ts       # Usuário atual
    ├── aviso.service.ts      # Alertas e confirmações
    └── categorias.service.ts # Categorias, cores e dicas
```

## Repositório

[github.com/JooaPedroS/oat2_front](https://github.com/JooaPedroS/oat2_front)

## Site upado na vercel

[https://oat2-front.vercel.app/](https://oat2-front.vercel.app/)

