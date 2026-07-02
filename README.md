# NEO_MSN

<div align="center">

![Java](https://img.shields.io/badge/Java-21-orange)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.x-6DB33F)
![React](https://img.shields.io/badge/React-19-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791)
![License](https://img.shields.io/badge/license-MIT-blue)

**Uma releitura moderna do clássico MSN Messenger utilizando tecnologias atuais.**

</div>

---

# 📖 Sobre o projeto

O **NEO_MSN** é uma aplicação Full Stack inspirada no clássico **MSN Messenger**, desenvolvida como projeto de estudo e aperfeiçoamento em desenvolvimento web moderno.

Mais do que reproduzir a interface do antigo mensageiro da Microsoft, o objetivo é construir um sistema completo de comunicação em tempo real, utilizando tecnologias amplamente empregadas no mercado.

O projeto foi concebido para aplicar conceitos importantes de Engenharia de Software, Arquitetura em Camadas, APIs REST, WebSockets, autenticação JWT, gerenciamento de estado, persistência de dados e desenvolvimento de interfaces modernas.

Embora mantenha a identidade visual inspirada no MSN Messenger, o sistema possui uma arquitetura totalmente atualizada, preparada para suportar novas funcionalidades e crescer de forma organizada.

---

# 🎯 Objetivos

O projeto possui alguns objetivos principais:

- Recriar a experiência clássica do MSN Messenger.
- Aplicar conceitos modernos de desenvolvimento Full Stack.
- Estudar arquiteturas escaláveis.
- Implementar comunicação em tempo real.
- Consolidar conhecimentos em React e Spring Boot.
- Explorar boas práticas de organização de código.
- Construir um projeto de portfólio robusto.

---

# ✨ Principais características

- Interface inspirada no MSN clássico
- Backend REST utilizando Spring Boot
- Comunicação em tempo real via WebSocket
- Autenticação utilizando JWT
- Sistema de amizades
- Conversas individuais
- Gerenciamento de usuários
- Upload de foto de perfil
- Status de presença
- Arquitetura preparada para expansão

---

# 🛠 Tecnologias

## Frontend

O frontend foi desenvolvido utilizando React com TypeScript e uma arquitetura baseada em componentes reutilizáveis.

### Principais tecnologias

- React
- TypeScript
- Vite
- TailwindCSS
- Zustand
- Axios
- React Router DOM
- Framer Motion
- SockJS
- STOMP.js

### Responsabilidades

- Interface do usuário
- Gerenciamento de estado
- Consumo da API
- Comunicação WebSocket
- Navegação
- Animações
- Atualização em tempo real

---

## Backend

O backend foi desenvolvido em Java utilizando Spring Boot seguindo uma arquitetura em camadas.

### Principais tecnologias

- Java 21
- Spring Boot
- Spring Security
- Spring Web
- Spring Data JPA
- Spring Validation
- Spring WebSocket
- JWT
- PostgreSQL
- Maven

### Responsabilidades

- Regras de negócio
- Persistência
- Autenticação
- Autorização
- Comunicação em tempo real
- Gerenciamento de usuários
- Conversas
- Grupos
- Mensagens

---

# 🏗 Arquitetura Geral

O projeto está dividido em duas aplicações independentes.

```
Frontend (React)

        │
        │ REST API
        ▼

Backend (Spring Boot)

        │
        ▼

 PostgreSQL
```

Para comunicação em tempo real:

```
Frontend

      │
      │ STOMP
      ▼

 WebSocket

      │
      ▼

 Backend
```

Essa separação permite que frontend e backend evoluam independentemente.

---

# 📁 Estrutura do projeto

```
neo_msn/

├── frontend/
│
├── backend/
│
├── .gitignore
│
└── README.md
```

---

# 📂 Estrutura do Frontend

```
frontend/

src/

├── assets/
│
├── components/
│
├── hooks/
│
├── pages/
│
├── services/
│
├── store/
│
├── types/
│
├── utils/
│
├── App.tsx
│
└── main.tsx
```

## Components

Contém componentes reutilizáveis.

Exemplos:

- ChatHeader
- MessageBubble
- Sidebar
- Modal
- Buttons
- Inputs

---

## Pages

Representam as telas principais.

Exemplos:

- Login
- Cadastro
- Home
- Chat

---

## Services

Responsáveis pela comunicação com o backend.

Exemplo:

```
AuthService

FriendService

ConversationService

MessageService

GroupService
```

---

## Store

Gerenciamento de estado utilizando Zustand.

Atualmente existem stores como:

- AuthStore
- FriendStore
- ConversationStore
- MessageStore

Cada store possui responsabilidade única.

---

## Hooks

Hooks personalizados.

Exemplos:

```
useAuth()

useSocket()

useDebounce()
```

---

## Types

Centraliza todas as interfaces e tipos do projeto.

---

## Utils

Funções auxiliares utilizadas em diversos componentes.

---

# 📂 Estrutura do Backend

```
backend/

src/main/java/com/vitor/backend/

├── auth/
├── config/
├── conversation/
├── friend/
├── group/
├── message/
├── notification/
├── security/
├── user/
├── websocket/
└── util/
```

Cada módulo possui sua própria organização interna.

Exemplo:

```
message/

├── dto/
├── mapper/
├── repository/
├── service/
├── controller/
└── entity
```

Essa organização facilita manutenção e escalabilidade.

---

# 🧱 Arquitetura do Backend

O backend segue uma arquitetura em camadas.

```
Controller

↓

Service

↓

Repository

↓

Database
```

Cada camada possui uma responsabilidade específica.

### Controller

Recebe as requisições HTTP.

Não contém regras de negócio.

---

### Service

Contém toda a lógica do sistema.

É onde ficam:

- validações
- regras
- autenticação
- permissões

---

### Repository

Responsável pelo acesso ao banco de dados através do Spring Data JPA.

---

### DTO

Utilizados para comunicação entre frontend e backend.

Evita expor diretamente as entidades do banco.

---

### Mapper

Responsáveis por converter Entidades em DTOs e vice-versa.

---

# 📚 Padrões utilizados

Durante o desenvolvimento são utilizados diversos padrões.

- DTO Pattern
- Mapper Pattern
- Repository Pattern
- Service Layer
- Dependency Injection
- RESTful API
- Component Based Architecture
- Global State Management (Zustand)

---

# 🚀 Filosofia do projeto

O foco do NEO_MSN nunca foi apenas reproduzir a aparência do MSN Messenger.

O objetivo é construir uma aplicação moderna, organizada e escalável, utilizando práticas semelhantes às encontradas em sistemas reais de produção.

Cada funcionalidade implementada busca equilibrar simplicidade, organização e facilidade de manutenção, permitindo que novas funcionalidades possam ser adicionadas futuramente sem comprometer a arquitetura existente.

---

# ⚙ Funcionalidades

Atualmente o NEO_MSN já possui uma base sólida e funcional para um mensageiro instantâneo.

As funcionalidades foram implementadas de forma modular, permitindo expansão futura sem grandes alterações na arquitetura.

---

# 🔐 Sistema de Autenticação

O projeto utiliza autenticação baseada em **JWT (JSON Web Token)**.

Todo o fluxo foi desenvolvido utilizando Spring Security.

## Funcionalidades

- Cadastro de usuários
- Login
- Logout
- Rotas protegidas
- Geração de Token JWT
- Validação automática do Token
- Identificação do usuário autenticado

---

## Fluxo de autenticação

```
Usuário

↓

Tela de Login

↓

POST /auth/login

↓

Backend valida usuário

↓

JWT

↓

Frontend salva Token

↓

Requisições autenticadas
```

---

## Informações armazenadas no Frontend

Após o login são armazenados:

- Token
- ID do usuário
- Nome de usuário
- Email

Essas informações são gerenciadas através da **AuthStore** utilizando Zustand.

---

# 👤 Gerenciamento de Usuários

Cada usuário possui um perfil próprio.

## Informações disponíveis

- Nome de usuário
- Email
- Foto de perfil
- Status
- Data de cadastro

---

## Foto de perfil

O sistema permite que o usuário altere sua foto de perfil.

A estrutura já foi preparada para suportar upload de imagens, permitindo futuras integrações com serviços de armazenamento.

---

## Status de presença

Cada usuário pode definir seu estado atual.

Atualmente são suportados:

| Status | Descrição |
|---------|-----------|
| 🟢 Online | Usuário disponível |
| 🟡 Ausente | Usuário temporariamente ausente |
| 🔴 Ocupado | Não deseja ser interrompido |
| ⚫ Invisível | Aparece offline para outros usuários |


---

# 🤝 Sistema de Amizades

O gerenciamento de amigos é um dos módulos centrais da aplicação.

Atualmente o sistema permite:

- Buscar usuários
- Enviar solicitação de amizade
- Aceitar solicitações
- Recusar solicitações
- Listar amigos
- Remover amigos

---

## Fluxo de amizade

```
Usuário A

↓

Pesquisar usuário

↓

Enviar solicitação

↓

Usuário B recebe pedido

↓

Aceitar

↓

Amizade criada
```

---

# 💬 Conversas

O sistema possui suporte para conversas individuais.

Cada conversa representa um relacionamento entre dois usuários.

---

## Funcionalidades implementadas

- Criar conversa automaticamente
- Abrir conversa existente
- Histórico de mensagens
- Envio de mensagens
- Exibição do remetente
- Exibição do destinatário
- Scroll automático

---

## Interface da conversa

Cada conversa possui:

- Cabeçalho
- Foto do usuário
- Status
- Área de mensagens
- Campo de digitação
- Botão de envio

---

# 💭 Mensagens

As mensagens possuem estrutura preparada para futuras expansões.

Cada mensagem contém informações como:

- ID
- Conversa
- Remetente
- Conteúdo
- Data de envio

---

## MessageBubble

O componente responsável pela renderização das mensagens diferencia automaticamente:

### Mensagens próprias

- alinhadas à direita

### Mensagens recebidas

- alinhadas à esquerda
- foto do remetente
- nome do remetente (quando necessário)

Essa estrutura também será utilizada em grupos.

---

# 👥 Conversas em Grupo

O projeto já possui a estrutura inicial para grupos.

Atualmente existe:

- Modal de criação
- Campo para nome
- Seleção de amigos

A persistência completa será implementada nas próximas etapas.

---

## Estrutura prevista

Cada grupo possuirá:

- Nome
- Foto
- Lista de participantes
- Administradores
- Histórico
- Data de criação

---

## Funcionalidades planejadas

- Alterar nome
- Alterar foto
- Adicionar participantes
- Remover participantes
- Promover administradores
- Sair do grupo

---

# 🌐 Comunicação em Tempo Real

Um dos principais objetivos do projeto é que praticamente toda a experiência seja atualizada em tempo real.

Será utilizado:

- WebSocket
- SockJS
- STOMP

---

## Eventos 

### Mensagens

Atualização instantânea.

---

### Status

Mudança automática para:

- Online
- Offline
- Ausente
- Ocupado

---

### Digitação

Indicador:

```
João está digitando...
```

---

### Solicitações

Atualização automática de:

- pedidos de amizade
- novos grupos
- convites

---

### Entrada e saída

Notificações quando um usuário:

- entrar
- sair
- alterar status

---

# 🔔 Sistema de Notificações

Um sistema completo de notificações.

Exemplos:

- Novo amigo
- Solicitação recebida
- Nova mensagem

---

# 🎨 Interface

O frontend foi desenvolvido buscando equilibrar nostalgia com uma aparência moderna.

Inspirado diretamente no MSN Messenger.

---

## Elementos presentes

- Barra lateral
- Lista de contatos
- Janela de conversa
- Cabeçalho
- Avatares
- Status
- Campos modernos
- Animações suaves

---

## Animações

Utilizando Framer Motion.

Exemplos:

- abertura de modais
- transições
- hover
- expansão de menus

---

# 📱 Responsividade

A interface está sendo construída pensando em múltiplos dispositivos.

Objetivos:

- Desktop
- Notebook
- Tablet
- Smartphone

---

# 🚧 Funcionalidades 

## Alta prioridade

- WebSocket
- Atualização em tempo real
- Indicador de digitação
- Mensagens não lidas
- Upload de imagens
- Upload de arquivos
- Pesquisa de usuários
- Compartilhamento de imagens
- Temas personalizados

---

# 🛣 Roadmap

## Versão 0.1

- ✅ Autenticação
- ✅ Login
- ✅ Cadastro
- ✅ JWT
- ✅ Lista de amigos
- ✅ Chat individual



# 💡 Decisões de Projeto

Durante o desenvolvimento algumas decisões arquiteturais foram tomadas visando escalabilidade.

Entre elas:

- Separação entre DTOs e entidades.
- Organização por domínio no backend.
- Estado global utilizando Zustand.
- Componentização da interface.
- Backend preparado para WebSocket.
- Frontend desacoplado da API.
- Estrutura modular para facilitar manutenção e futuras expansões.


# 🚀 Instalação e Configuração

Esta seção descreve como configurar o ambiente de desenvolvimento do **NEO_MSN**.

---

# 📋 Pré-requisitos

Antes de executar o projeto, certifique-se de possuir as seguintes ferramentas instaladas.

## Backend

- Java 21 ou superior
- Maven 3.9+
- PostgreSQL 16+

## Frontend

- Node.js 20+
- npm ou pnpm

## Ferramentas recomendadas

- IntelliJ IDEA
- Visual Studio Code
- Postman ou Insomnia
- DBeaver
- Git

---

# 📥 Clonando o projeto

```bash
git clone https://github.com/VitorFoppa/Neo_MSN.git

cd neo_msn
```

---

# 📂 Estrutura do repositório

```
neo_msn/

├── backend/
│
├── frontend/
│
├── .gitignore
│
└── README.md
```

Cada pasta representa uma aplicação independente.

---

# ⚙ Executando o Backend

Entre na pasta do backend.

```bash
cd backend
```

Execute utilizando o Maven Wrapper.

```bash
./mvnw spring-boot:run
```

Ou utilizando o Maven instalado.

```bash
mvn spring-boot:run
```

Após iniciar corretamente:

```
http://localhost:8080
```

---

# ⚛ Executando o Frontend

Entre na pasta do frontend.

```bash
cd frontend
```

Instale as dependências.

```bash
npm install
```

Inicie o servidor.

```bash
npm run dev
```

O frontend ficará disponível em:

```
http://localhost:5173
```

---

# 🗄 Configuração do Banco de Dados

O projeto utiliza PostgreSQL.

Crie um banco chamado:

```
neo_msn
```

---

## application.properties

Configure as credenciais.

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/neo_msn
spring.datasource.username=postgres
spring.datasource.password=sua_senha

spring.jpa.hibernate.ddl-auto=update

spring.jpa.show-sql=true

spring.jpa.properties.hibernate.format_sql=true
```

---

# 🔐 Configuração do JWT

Também no arquivo:

```properties
jwt.secret=sua_chave_super_secreta
jwt.expiration=86400000
```

O tempo acima representa 24 horas.

---

# 📦 Dependências principais

## Backend

Entre as principais dependências utilizadas estão:

- Spring Web
- Spring Security
- Spring Validation
- Spring Data JPA
- Spring WebSocket
- PostgreSQL Driver
- JWT
- Lombok

---

## Frontend

Principais bibliotecas:

- React
- React Router
- Axios
- Zustand
- Framer Motion
- SockJS
- STOMP.js
- TailwindCSS

---

# 🔄 Fluxo da Aplicação

```
Frontend

↓

API REST

↓

Spring Boot

↓

Service

↓

Repository

↓

PostgreSQL
```

Quando houver comunicação em tempo real:

```
Frontend

↓

WebSocket

↓

Spring Boot

↓

Clientes conectados
```

---

# 🌐 Organização da API

A API segue o padrão REST.

Cada módulo possui seu próprio conjunto de endpoints.

Exemplo:

```
/auth

/users

/friends

/conversations

/messages

/groups
```

Essa organização facilita a manutenção e o crescimento do sistema.

---

# 🔑 Autenticação nas Requisições

Após o login, todas as requisições protegidas utilizam:

```
Authorization

Bearer TOKEN
```

O Spring Security é responsável por validar automaticamente o token.

---

# 📨 Estrutura das Mensagens

As mensagens seguem um fluxo simples.


Usuário

↓

Frontend

↓

WebSocket

↓

Backend

↓

Persistência

↓

Envio ao destinatário


---

# 🔌 WebSocket

A comunicação em tempo real utiliza:

- STOMP
- SockJS
- Spring WebSocket

Responsabilidades:

- envio de mensagens;
- atualização de status;
- indicador de digitação;
- notificações;
- atualização de grupos.

---

# 📁 Organização do Frontend

```
components/
```

Componentes reutilizáveis.

Exemplos:

- Sidebar
- ChatHeader
- MessageBubble
- Modals
- Buttons

---

```
pages/
```

Representam as páginas da aplicação.

---

```
services/
```

Responsáveis pelas chamadas HTTP.

Cada domínio possui seu próprio service.

Exemplo:

```
AuthService

FriendService

ConversationService

MessageService
```

---

```
store/
```

Gerenciamento global utilizando Zustand.

Stores atuais:

- AuthStore
- FriendStore
- ConversationStore
- MessageStore

---

```
hooks/
```

Hooks reutilizáveis.

---

```
types/
```

Interfaces TypeScript.

---

```
utils/
```

Funções auxiliares.

---

# 📁 Organização do Backend

Cada domínio possui sua própria estrutura.

Exemplo:

```
message/

controller/

service/

repository/

dto/

mapper/

entity/
```

Essa abordagem evita grandes pacotes compartilhados e facilita a manutenção.

---

# 🧩 DTOs

Todas as comunicações entre frontend e backend utilizam DTOs.

Exemplo:

```
LoginRequestDTO

LoginResponseDTO

MessageRequestDTO

MessageResponseDTO

UserResponseDTO
```

Benefícios:

- segurança;
- desacoplamento;
- versionamento futuro;
- facilidade de manutenção.

---

# 🔄 Mappers

Os mappers convertem entidades em DTOs.

Exemplo:

```
Message

↓

MessageMapper

↓

MessageResponseDTO
```

Esse padrão evita exposição direta das entidades do banco.

---

# 🧪 Testes

Atualmente o foco principal do projeto é a implementação das funcionalidades.

Está previsto adicionar posteriormente:

- testes unitários;
- testes de integração;
- testes de API;
- testes do frontend.

---

# 📈 Escalabilidade

A arquitetura foi planejada para facilitar futuras implementações.

Entre elas:

- múltiplos servidores;
- cache;
- filas;
- microsserviços;
- armazenamento externo de arquivos;
- notificações push.

---

# 📚 Convenções utilizadas

## Backend

- Controllers finos.
- Regras concentradas na camada Service.
- Repository apenas para acesso ao banco.
- DTOs para entrada e saída.
- Mappers para conversão.

---

## Frontend

- Componentes reutilizáveis.
- Estado global com Zustand.
- Services responsáveis pela comunicação.
- Tipagem centralizada.
- Hooks reutilizáveis.

---

# 💾 Persistência

Atualmente a persistência é realizada utilizando PostgreSQL através do Spring Data JPA.

A estratégia utilizada é:

```
Entity

↓

Repository

↓

PostgreSQL
```

---

# 🛠 Ferramentas utilizadas durante o desenvolvimento

- Git
- GitHub
- VS Code
- Maven
- npm

---

# 🏛 Arquitetura e Decisões de Projeto

O NEO_MSN foi desenvolvido priorizando organização, legibilidade e facilidade de manutenção.

Ao invés de simplesmente fazer a aplicação funcionar, grande parte das decisões arquiteturais foram tomadas pensando em como um sistema real evolui ao longo do tempo.

Toda nova funcionalidade busca seguir os mesmos padrões de organização para evitar código duplicado e facilitar futuras implementações.

---

# 📐 Padrões utilizados

Durante o desenvolvimento diversos padrões de projeto foram adotados.

## Backend

- Layered Architecture
- Repository Pattern
- DTO Pattern
- Mapper Pattern
- Dependency Injection
- RESTful API
- Service Layer
- Builder Pattern (quando necessário)

---

## Frontend

- Component Based Architecture
- Global State Management (Zustand)
- Custom Hooks
- Services Pattern
- Reutilização de Componentes
- Organização por Responsabilidade

---

# 🎯 Filosofia do Código

O projeto segue algumas regras simples durante o desenvolvimento.

## Backend

- Controllers não possuem regra de negócio.
- Services concentram toda a lógica da aplicação.
- Repositories apenas acessam o banco.
- DTOs representam a comunicação externa.
- Entities representam apenas persistência.

---

## Frontend

Cada componente deve possuir apenas uma responsabilidade.

Exemplos:

```
ChatHeader

↓

Apenas cabeçalho
```

```
MessageBubble

↓

Apenas renderização da mensagem
```

```
FriendList

↓

Apenas lista de amigos
```

Essa abordagem facilita reutilização e manutenção.

---

# 🌱 Escalabilidade

O projeto foi estruturado para facilitar futuras implementações.

Alguns exemplos:

- novos tipos de mensagens;
- chamadas de voz;
- chamadas de vídeo;
- compartilhamento de tela;
- notificações push;
- armazenamento em nuvem;
- criptografia ponta a ponta;
- múltiplos dispositivos;
- autenticação OAuth.

Grande parte dessas funcionalidades poderá ser adicionada sem alterações significativas na arquitetura existente.

---

# 🔮 Funcionalidades Futuras

## Comunicação

- Chamadas de voz
- Chamadas de vídeo
- Compartilhamento de tela
- Mensagens temporárias
- Reações em mensagens
- Responder mensagens
- Encaminhar mensagens

---

## Interface

- Temas claros e escuros
- Sons clássicos do MSN
- Emoticons clássicos
- Stickers
- GIFs
- Janelas destacáveis
- Múltiplas conversas simultâneas

---

## Usuários

- Alteração de senha
- Recuperação de conta
- Verificação por e-mail
- Configurações de privacidade
- Bloquear usuários
- Silenciar conversas

---

## Grupos

- Foto do grupo
- Administradores
- Convites
- Permissões
- Mensagens fixadas
- Enquetes

---

## Mensagens

- Upload de imagens
- Upload de vídeos
- Upload de documentos
- Áudios
- Compartilhamento de localização
- Pesquisa de mensagens

---

# 📊 Situação Atual do Projeto

Até o momento, o projeto conta com uma base sólida para um mensageiro moderno.

## Implementado

- ✅ Estrutura Full Stack
- ✅ React + Spring Boot
- ✅ Autenticação JWT
- ✅ Cadastro de usuários
- ✅ Login
- ✅ Sistema de amizades
- ✅ Conversas individuais
- ✅ Histórico de mensagens
- ✅ Upload de foto de perfil
- ✅ Interface inspirada no MSN
- ✅ Gerenciamento de estado com Zustand
- ✅ Arquitetura modular

---

## Planejado

- 📌 Chamadas de voz
- 📌 Chamadas de vídeo
- 📌 Compartilhamento de tela
- 📌 Emojis
- 📌 Stickers
- 📌 Temas
- 📌 Pesquisa de mensagens

---

# 🤝 Contribuindo

Contribuições são sempre bem-vindas.

Caso deseje contribuir:

1. Faça um Fork do projeto.

2. Crie uma nova branch.

```bash
git checkout -b feature/minha-feature
```

3. Faça suas alterações.

4. Commit.

```bash
git commit -m "feat: adiciona nova funcionalidade"
```

5. Envie para seu repositório.

```bash
git push origin feature/minha-feature
```

6. Abra um Pull Request.

---

# 📝 Licença

Este projeto é distribuído sob a licença **MIT**.

Você pode utilizá-lo para estudos, aprendizado e como referência para projetos próprios.

---

# 💙 Agradecimentos

Este projeto existe graças ao desejo de unir nostalgia e tecnologia moderna.

O MSN Messenger marcou uma geração e serviu como inspiração para a construção de uma aplicação atual, utilizando ferramentas amplamente adotadas no mercado.

Além do aspecto nostálgico, o desenvolvimento do NEO_MSN tem sido uma excelente oportunidade para aprofundar conhecimentos em:

- React
- TypeScript
- Spring Boot
- Spring Security
- JWT
- PostgreSQL
- WebSockets
- Arquitetura de Software
- Desenvolvimento Full Stack

---

# 📌 Status do Projeto

> 🚧 **Em desenvolvimento ativo**

Novas funcionalidades estão sendo implementadas continuamente.

O objetivo é transformar o NEO_MSN em um mensageiro completo, mantendo a essência do MSN Messenger enquanto incorpora recursos modernos e uma arquitetura robusta.

---

<div align="center">

## ⭐ Se este projeto foi interessante para você, deixe uma estrela no repositório!

Desenvolvido com ❤️ utilizando **React**, **Spring Boot** e muita nostalgia.

</div>
