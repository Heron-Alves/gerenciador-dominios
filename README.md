
<div align="center">

# 🌐 Domain Manager

### Sistema de gerenciamento e monitoramento de domínios

Aplicação Full Stack desenvolvida para centralizar o gerenciamento de domínios, registradoras, vencimentos, renovações e diagnósticos de infraestrutura.

![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=for-the-badge&logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8.4-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?style=for-the-badge&logo=prisma)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-45BA4B?style=for-the-badge&logo=playwright&logoColor=white)

![Status](https://img.shields.io/badge/Status-MVP_Funcional-success?style=flat-square)

</div>

---

## 📖 Sobre o projeto

O **Domain Manager** é uma aplicação web Full Stack desenvolvida como parte de um desafio técnico, com o objetivo de facilitar o gerenciamento centralizado de domínios e suas respectivas registradoras.

O sistema permite acompanhar datas de vencimento, registrar renovações, consultar históricos de atividades e realizar diagnósticos reais de DNS e certificados SSL/TLS.

O desenvolvimento priorizou:

- Organização e separação de responsabilidades.
- Segurança e validação de dados.
- Integridade das informações.
- Experiência do usuário.
- Responsividade.
- Facilidade de manutenção.
- Padronização do ambiente de desenvolvimento.
- Possibilidade de evolução da aplicação.

---

## 📸 Demonstração

### Dashboard

Painel centralizado com indicadores de domínios ativos, vencidos, próximos do vencimento, renovação automática e registradoras.

![Dashboard](docs/screenshots/dashboard.png)

### Gerenciamento de domínios

Listagem de domínios com pesquisa, filtros, informações de vencimento e ações de gerenciamento.

![Domínios](docs/screenshots/domains.png)

### Detalhes e histórico

Visualização das informações do domínio, dados da registradora, renovação e histórico de atividades.

![Detalhes](docs/screenshots/domain-details.png)

### Diagnóstico DNS

Consulta real aos registros DNS do domínio, apresentando resultados encontrados, ausentes e possíveis erros.

![Diagnóstico DNS](docs/screenshots/dns.png)

### Certificado SSL/TLS

Verificação real do certificado digital, incluindo validade, autoridade certificadora, protocolo e informações criptográficas.

![Certificado SSL](docs/screenshots/ssl.png)

### Gerenciamento de registradoras

Cadastro e manutenção das empresas responsáveis pelo registro dos domínios.

![Registradoras](docs/screenshots/registrars.png)

### Autenticação administrativa

Tela de login com autenticação e controle de acesso às páginas e APIs.

![Login](docs/screenshots/login.png)

### Responsividade

Interface adaptada para computadores, tablets e dispositivos móveis.

<div align="center">
  <img src="docs/screenshots/mobile.png" alt="Versão mobile" width="320"/>
</div>

> As imagens representam a aplicação em execução com dados demonstrativos. As datas cadastradas de vencimento dos domínios não representam necessariamente suas datas oficiais de registro.

---

## 🚀 Funcionalidades

### Dashboard

- Total de domínios cadastrados.
- Domínios ativos.
- Domínios próximos do vencimento.
- Domínios vencidos.
- Domínios com renovação automática configurada.
- Total de registradoras.
- Listagem dos próximos vencimentos.

### Gerenciamento de domínios

- Cadastro de domínios.
- Listagem e pesquisa.
- Filtros de gerenciamento.
- Edição de informações.
- Exclusão com confirmação.
- Visualização detalhada.
- Associação com registradoras.
- Controle de datas de registro e vencimento.
- Indicador de renovação automática.
- Campo de observações.
- Classificação automática de status.

### Renovação e histórico

- Registro manual de renovação.
- Validação da nova data de vencimento.
- Histórico de criação.
- Histórico de alterações.
- Histórico de renovações.
- Registro cronológico das atividades.

### Gerenciamento de registradoras

- Cadastro de registradoras.
- Edição de informações.
- Exclusão de registradoras sem vínculos.
- Cadastro opcional de website.
- Contagem de domínios associados.
- Prevenção de registros duplicados.
- Proteção contra exclusão de registradoras em utilização.

### Diagnóstico DNS

Consultas reais utilizando os recursos nativos do Node.js.

| Registro | Finalidade |
|----------|------------|
| A | Endereços IPv4 |
| AAAA | Endereços IPv6 |
| MX | Servidores de e-mail |
| NS | Servidores de nomes |
| TXT | Registros de texto |
| CNAME | Alias de domínio |
| SOA | Informações da zona DNS |

O diagnóstico apresenta:

- Quantidade de registros consultados.
- Registros encontrados.
- Registros ausentes.
- Erros de consulta.
- Tempo de execução.
- Data e horário da última consulta.

### Monitoramento SSL/TLS

- Consulta real ao certificado digital.
- Validação da identidade do domínio.
- Verificação da validade do certificado.
- Identificação de certificados inválidos.
- Identificação de certificados vencidos.
- Identificação de vencimentos próximos.
- Autoridade certificadora.
- Protocolo TLS.
- Cifra criptográfica.
- Número de série.
- Fingerprint SHA-256.
- Nomes alternativos do certificado (SAN).
- Restrições de acesso a endereços de rede não públicos.

### Autenticação

- Login administrativo.
- Logout.
- Senhas armazenadas com hash bcrypt.
- Sessões utilizando JWT.
- Cookies HttpOnly.
- Expiração de sessão.
- Proteção de páginas administrativas.
- Proteção dos endpoints da API.
- Validação da existência do usuário no banco de dados.

---

## 🛠️ Tecnologias utilizadas

| Tecnologia | Finalidade |
|------------|------------|
| Next.js 16 | Framework Full Stack |
| React 19 | Interface de usuário |
| TypeScript | Tipagem estática |
| Tailwind CSS 4 | Estilização e responsividade |
| MySQL 8.4 | Banco de dados relacional |
| Prisma ORM 6 | Acesso ao banco e migrations |
| Docker | Infraestrutura do banco de dados |
| Docker Compose | Gerenciamento do ambiente |
| Zod | Validação de dados |
| bcryptjs | Hash de senhas |
| jose | Criação e validação de JWT |
| Lucide React | Biblioteca de ícones |
| ipaddr.js | Validação de endereços IP |
| Playwright | Automação de capturas de tela |
| ESLint | Análise estática de código |
| Git | Controle de versão |

---

## 🏗️ Arquitetura

A aplicação utiliza o Next.js como framework Full Stack, organizando a interface, os endpoints REST, as regras de negócio e a persistência de dados em camadas.

```mermaid
flowchart TD
    A[Interface React / Next.js] --> B[Route Handlers - API REST]
    A --> C[Server Components]
    B --> D[Validação e autenticação]
    D --> E[Services]
    C --> E
    E --> F[Prisma ORM]
    F --> G[(MySQL - Docker)]
    E --> H[Consulta DNS]
    E --> I[Consulta SSL/TLS]
    D --> J[JWT e bcrypt]
```

### Separação de responsabilidades

| Camada | Responsabilidade |
|--------|------------------|
| Components | Interface e componentes reutilizáveis |
| App Router | Páginas e navegação |
| Route Handlers | Endpoints HTTP |
| Services | Regras de negócio |
| Schemas | Validação de dados |
| Lib | Prisma, autenticação e sessão |
| Utils | Funções auxiliares |
| Prisma | Modelagem e migrations |
| Scripts | Administração e automações |

---

## 📂 Estrutura de pastas

```text
gerenciador-dominios/
├── docs/
│   └── screenshots/
├── prisma/
│   ├── migrations/
│   └── schema.prisma
├── public/
├── scripts/
│   ├── create-admin.ts
│   ├── screenshots.ts
│   └── setup.ts
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   ├── domains/
│   │   │   └── registrars/
│   │   ├── domains/
│   │   ├── login/
│   │   ├── registrars/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── dashboard/
│   │   ├── domains/
│   │   ├── layout/
│   │   └── registrars/
│   ├── generated/
│   ├── lib/
│   ├── schemas/
│   ├── services/
│   ├── types/
│   ├── utils/
│   └── proxy.ts
├── .env.example
├── .gitignore
├── compose.yaml
├── package.json
├── prisma.config.ts
└── README.md
```

O Prisma Client é gerado localmente durante a configuração do ambiente.

---

## 🗄️ Modelagem do banco de dados

O banco de dados possui quatro entidades principais.

```mermaid
erDiagram
    REGISTRAR ||--o{ DOMAIN : possui
    DOMAIN ||--o{ DOMAIN_HISTORY : registra

    REGISTRAR {
        int id PK
        string name UK
        string website
        datetime createdAt
        datetime updatedAt
    }

    DOMAIN {
        int id PK
        string name UK
        date registeredAt
        date expiresAt
        boolean autoRenew
        string notes
        int registrarId FK
        datetime createdAt
        datetime updatedAt
    }

    DOMAIN_HISTORY {
        int id PK
        int domainId FK
        enum action
        string description
        datetime createdAt
    }

    USER {
        int id PK
        string name
        string email UK
        string passwordHash
        datetime createdAt
        datetime updatedAt
    }
```

### Regras de integridade

- Nomes de domínios únicos.
- Nomes de registradoras únicos.
- E-mails de usuários únicos.
- Relacionamento obrigatório entre domínio e registradora.
- Restrição de exclusão de registradoras vinculadas.
- Exclusão em cascata do histórico ao excluir um domínio.
- Índices para auxiliar consultas por vencimento e relacionamentos.

---

## ⚙️ Instalação e execução


### ⚡ Instalação rápida — Setup automatizado

O projeto possui um script de configuração automatizada para facilitar a instalação e a avaliação técnica.

#### Pré-requisitos

- Node.js 22.13+ (linha 22 LTS).
- npm.
- Git.
- Docker Desktop em execução.

#### Clonar o projeto

```bash
git clone https://github.com/Heron-Alves/gerenciador-dominios.git
cd gerenciador-dominios
```

#### Instalar e executar

```bash
npm ci
npm run setup
```

O comando `npm run setup` realiza automaticamente:

- Verificação da disponibilidade do Docker.
- Criação do arquivo `.env`, caso não exista.
- Geração de credenciais seguras e aleatórias.
- Inicialização do MySQL.
- Aplicação das migrations.
- Geração do Prisma Client.
- Criação do administrador inicial.
- Inicialização da aplicação Next.js.

#### Acessar o sistema

URL: http://localhost:3000

**Credenciais iniciais:**

- E-mail: `admin@domainmanager.com`
- Senha: consulte a variável `ADMIN_PASSWORD` no arquivo `.env`.

Caso exista uma configuração anterior, o script preserva as credenciais e os dados existentes.

> Não é necessário criar o banco de dados manualmente, instalar o MySQL localmente ou configurar as variáveis de ambiente em uma primeira instalação com o setup automatizado.

---

### 🔧 Instalação manual (alternativa)

Caso prefira configurar o ambiente manualmente, siga as instruções abaixo.


### Pré-requisitos

- Node.js 22.13 ou superior na linha 22 LTS.
- npm.
- Git.
- Docker Desktop ou Docker Engine com Docker Compose v2.

O Docker deve estar em execução antes de iniciar o ambiente.

Não é necessário instalar o MySQL diretamente no computador.

### 1. Clonar o repositório

```bash
git clone https://github.com/Heron-Alves/gerenciador-dominios.git

cd gerenciador-dominios
```

### 2. Instalar as dependências

```bash
npm ci
```

### 3. Configurar as variáveis de ambiente

Crie o arquivo `.env` utilizando o `.env.example`.

Windows (PowerShell):

```powershell
Copy-Item .env.example .env
```

Linux ou macOS:

```bash
cp .env.example .env
```

Configure as variáveis:

```env
MYSQL_ROOT_PASSWORD=your_root_password
MYSQL_DATABASE=gerenciador_dominios
MYSQL_USER=domain_user
MYSQL_PASSWORD=your_database_password

DATABASE_URL="mysql://domain_user:your_database_password@localhost:3307/gerenciador_dominios"

SHADOW_DATABASE_URL="mysql://domain_user:your_database_password@localhost:3307/gerenciador_dominios_shadow"

AUTH_SECRET=""

ADMIN_NAME="Administrador"
ADMIN_EMAIL="admin@domainmanager.com"
ADMIN_PASSWORD=""
```

Substitua os valores de exemplo por credenciais próprias.

A senha utilizada em `MYSQL_PASSWORD` deve corresponder à senha informada nas URLs de conexão.

Caracteres especiais nas credenciais das URLs devem ser codificados adequadamente.

Para gerar uma chave de autenticação segura:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copie o resultado para a variável `AUTH_SECRET`.

Configure também uma senha administrativa com pelo menos 12 caracteres e no máximo 72 bytes.

> Nunca compartilhe ou versione o arquivo `.env`.

### 4. Inicializar o banco de dados

```bash
docker compose up -d --wait
```

Verifique o container:

```bash
docker compose ps
```

Configuração do banco:

| Configuração | Valor |
|--------------|-------|
| Banco | MySQL 8.4 |
| Host | localhost |
| Porta externa | 3307 |
| Porta interna | 3306 |
| Database | gerenciador_dominios |
| Container | gerenciador-dominios-db |

O banco utiliza um volume persistente, preservando os dados entre reinicializações do container.

### 5. Executar as migrations

```bash
npx prisma migrate deploy
```

Esse comando aplica as migrations existentes no repositório.

### 6. Gerar o Prisma Client

```bash
npx prisma generate
```

### 7. Criar o administrador

```bash
npm run admin:create
```

O script utiliza as variáveis administrativas configuradas no `.env`.

A senha é armazenada no banco utilizando hash bcrypt.

Caso o usuário já exista, o script não cria um registro duplicado.

### 8. Iniciar a aplicação

```bash
npm run dev
```

Acesse:

http://localhost:3000

Realize o login utilizando o e-mail e a senha configurados no `.env`.

Após autenticar, cadastre uma registradora e, em seguida, os domínios que deseja gerenciar.

---

## 🐳 Inicialização simplificada

Após realizar a configuração inicial, utilize:

```bash
npm run dev:local
```

Esse comando inicializa o banco de dados, aguarda sua disponibilidade e inicia o servidor Next.js.

Para encerrar a aplicação, pressione `Ctrl + C`.

Para parar o banco de dados:

```bash
npm run docker:stop
```

Os dados permanecem armazenados no volume Docker.

### Shadow database para desenvolvimento

O comando `prisma migrate deploy` não necessita de uma shadow database ativa.

Caso seja necessário criar novas migrations utilizando `prisma migrate dev`, configure o banco auxiliar.

Acesse o MySQL:

```bash
docker compose exec db mysql -u root -p
```

Informe a senha root configurada no `.env` e execute:

```sql
CREATE DATABASE IF NOT EXISTS gerenciador_dominios_shadow;

GRANT ALL PRIVILEGES
ON gerenciador_dominios_shadow.*
TO 'domain_user'@'%';
```

Caso tenha alterado o usuário padrão, ajuste o comando SQL.

Saia do MySQL:

```sql
EXIT;
```

Agora será possível utilizar:

```bash
npx prisma migrate dev --name nome_da_migration
```

---

## 🔌 Documentação da API

A aplicação disponibiliza endpoints REST utilizando os Route Handlers do Next.js.

Base URL:

```text
http://localhost:3000/api
```

### Autenticação

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | `/api/auth/login` | Autenticar usuário |
| POST | `/api/auth/logout` | Encerrar sessão |

### Dashboard

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/dashboard` | Consultar indicadores |

### Domínios

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/domains` | Listar domínios |
| POST | `/api/domains` | Cadastrar domínio |
| GET | `/api/domains/:id` | Consultar domínio |
| PUT | `/api/domains/:id` | Atualizar domínio |
| DELETE | `/api/domains/:id` | Excluir domínio |
| PATCH | `/api/domains/:id/renew` | Registrar renovação |
| GET | `/api/domains/:id/dns` | Consultar registros DNS |
| GET | `/api/domains/:id/ssl` | Verificar certificado SSL |

### Registradoras

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/registrars` | Listar registradoras |
| POST | `/api/registrars` | Cadastrar registradora |
| GET | `/api/registrars/:id` | Consultar registradora |
| PUT | `/api/registrars/:id` | Atualizar registradora |
| DELETE | `/api/registrars/:id` | Excluir registradora |

### Exemplo de autenticação

```http
POST /api/auth/login
Content-Type: application/json
```

```json
{
  "email": "admin@domainmanager.com",
  "password": "sua_senha_administrativa"
}
```

Após a autenticação, o servidor envia um cookie de sessão.

As requisições aos endpoints protegidos devem incluir esse cookie.

Requisições sem autenticação recebem:

```json
{
  "message": "Acesso não autorizado."
}
```

### Principais códigos HTTP

| Código | Descrição |
|--------|-----------|
| 200 | Operação realizada com sucesso |
| 201 | Registro criado |
| 400 | Dados inválidos |
| 401 | Acesso não autorizado |
| 404 | Registro não encontrado |
| 409 | Conflito de dados ou regra de negócio |
| 500 | Erro interno do servidor |

---

## 🔐 Segurança

A aplicação implementa mecanismos de segurança nas camadas de autenticação, validação, persistência e comunicação externa.

### Autenticação e sessão

- Hash de senhas utilizando bcrypt.
- JWT assinado com HS256.
- Validação de assinatura, emissor e audiência.
- Sessão com duração de oito horas.
- Cookies HttpOnly.
- Cookies SameSite=Lax.
- Cookies Secure em ambiente de produção.
- Proteção de rotas utilizando o Proxy do Next.js.
- Validação de sessão nas páginas e endpoints protegidos.
- Verificação da existência do usuário no banco de dados.

### Validação e integridade

- Validação de entradas utilizando Zod.
- Restrições de unicidade no banco de dados.
- Integridade referencial.
- Tratamento de conflitos.
- Tratamento de erros.
- Credenciais armazenadas em variáveis de ambiente.

### Segurança das consultas externas

A consulta SSL/TLS possui medidas de mitigação contra SSRF:

- Validação do hostname.
- Resolução e validação dos endereços IP.
- Bloqueio de endereços privados e reservados.
- Bloqueio de hostnames locais.
- Conexão TLS utilizando um endereço IP previamente validado.
- Verificação da identidade do certificado.
- Limites de tempo nas consultas.

Essas medidas reduzem riscos, mas não substituem uma revisão completa de segurança antes da exposição pública da aplicação.

---

## 🧪 Validações e testes

Durante o desenvolvimento, foram realizadas validações estáticas e verificações funcionais manuais.

### TypeScript e ESLint

```bash
npm run check
```

Esse comando executa:

```bash
tsc --noEmit && eslint src
```

### Validação do Prisma

```bash
npx prisma validate
```

### Cenários verificados durante o desenvolvimento

- Cadastro, edição e exclusão de domínios.
- Cadastro e edição de registradoras.
- Prevenção de registros duplicados.
- Restrição de exclusão de registradoras vinculadas.
- Renovação de domínios.
- Registro do histórico de atividades.
- Exclusão em cascata do histórico.
- Atualização dos indicadores do dashboard.
- Consultas DNS em domínios existentes e inexistentes.
- Verificação de certificados SSL válidos e inválidos.
- Bloqueio de endereços não públicos na consulta SSL.
- Login com credenciais válidas e inválidas.
- Logout.
- Redirecionamento de usuários não autenticados.
- Retorno HTTP 401 em consultas protegidas.
- Responsividade da interface.

### Automação de screenshots

O projeto possui um script utilizando Playwright para gerar imagens reais da aplicação.

Instale o navegador Chromium:

```bash
npx playwright install chromium
```

Com a aplicação em execução:

```bash
npm run screenshots
```

As imagens são armazenadas em:

```text
docs/screenshots/
```

O script utiliza as credenciais administrativas do `.env` e realiza consultas reais de DNS e SSL.

Para capturar os detalhes de um domínio específico, configure:

```env
SCREENSHOT_DOMAIN_ID=13
```

Substitua o valor pelo ID de um domínio existente no banco de dados.

O domínio selecionado deve permitir as consultas DNS e SSL/TLS.

A automação de screenshots não substitui uma suíte de testes automatizados.

---

## 📦 Build de produção

Após configurar o banco de dados, aplicar as migrations e gerar o Prisma Client, execute:

```bash
npm run build
```

Para iniciar a aplicação compilada:

```bash
npm start
```

Acesse:

http://localhost:3000

O banco de dados deve permanecer em execução.

Para uma implantação pública, configure HTTPS e revise os requisitos de segurança e infraestrutura.

---

## 📋 Scripts disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia o ambiente de desenvolvimento |
| `npm run dev:local` | Inicializa Docker e Next.js |
| `npm run docker:stop` | Para o banco de dados |
| `npm run admin:create` | Cria o administrador inicial |
| `npm run screenshots` | Gera imagens da aplicação |
| `npm run lint` | Executa o ESLint |
| `npm run check` | Valida TypeScript e ESLint |
| `npm run build` | Gera o build de produção |
| `npm start` | Executa a aplicação compilada |
| `npm run setup` | Configura e inicializa todo o ambiente automaticamente |

---

## 📈 Melhorias futuras

- [ ] Notificações automáticas de vencimento.
- [ ] Envio de alertas por e-mail.
- [ ] Consultas DNS e SSL periódicas.
- [ ] Integração com APIs de registradoras.
- [ ] Consulta de informações RDAP/WHOIS.
- [ ] Exportação de relatórios.
- [ ] Gerenciamento de múltiplos usuários e permissões.
- [ ] Paginação para grandes volumes de dados.
- [ ] Testes unitários, de integração e E2E.
- [ ] Pipeline de integração contínua (CI/CD).
- [ ] Containerização completa da aplicação.
- [ ] Rate limiting e proteção adicional contra CSRF.
- [ ] Revogação de sessões no servidor.
- [ ] Atualização e revisão de segurança das dependências.

### Limitações conhecidas

O projeto foi desenvolvido como um MVP para avaliação técnica.

- As datas de registro e vencimento dos domínios são gerenciadas manualmente.
- O indicador de renovação automática não realiza pagamentos ou renovações externas.
- Os diagnósticos DNS e SSL são executados sob demanda.
- A validade do certificado SSL é independente da validade do registro do domínio.
- O Docker Compose disponibiliza o banco de dados; a aplicação Next.js é executada separadamente.
- O histórico acompanha atividades dos domínios existentes e é removido em cascata quando um domínio é excluído.
- O npm audit identificou vulnerabilidades de severidade alta na árvore de dependências relacionada ao Prisma. A atualização corretiva sugerida envolve uma mudança de versão principal e deverá ser validada antes de uma implantação pública.

---

## 🎯 Objetivos técnicos

Este projeto foi desenvolvido para demonstrar conhecimentos práticos em:

- Desenvolvimento Full Stack.
- Desenvolvimento de APIs REST.
- Modelagem de banco de dados relacional.
- Autenticação e segurança.
- Arquitetura de aplicações web.
- Validação de dados e regras de negócio.
- Docker e gerenciamento de ambientes.
- Diagnósticos de infraestrutura DNS e SSL/TLS.
- Responsividade e experiência do usuário.
- Versionamento e documentação técnica.

---

## 👨‍💻 Autor

**Heron José Alves da Silva**

Desenvolvedor Full Stack | Estudante de Engenharia de Software

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/heron-alves-542015216/)

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Heron-Alves)

---

<div align="center">

Desenvolvido por Heron Alves.

**Domain Manager — Gerenciamento, monitoramento e controle de domínios.**

</div>
