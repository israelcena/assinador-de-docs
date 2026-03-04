# Projeto: Assinador de Documentos com DocuSign

## 1. Visão Geral
Aplicação web para orquestrar assinaturas de documentos via DocuSign. O sistema permite que o usuário faça o upload de um arquivo, adicione assinantes dinamicamente através de uma modal e gerencie o processo de assinatura, salvando os documentos de forma segura no seu próprio Google Drive.

## 2. Stack Tecnológico
*   **Framework Principal:** Next.js (Fullstack - atende Frontend e Backend/API Routes)
*   **Estilização e Componentes:** Tailwind CSS + shadcn/ui (para criação acelerada de interfaces bonitas e acessíveis)
*   **Banco de Dados:** SQLite
*   **ORM:** Prisma ORM
*   **Autenticação:** Auth.js (NextAuth) focado no provedor do Google (com escopo para o Google Drive)
*   **Armazenamento de Arquivos:** Google Drive da conta pessoal do usuário logado (via Google Drive API)
*   **Motor de Assinatura:** DocuSign (eSignature API e DocuSign Connect para Webhooks)
*   **Testes (TDD):** Vitest + React Testing Library (Frontend) e Supertest (Backend/APIs)

## 3. Decisões Arquiteturais e Fluxos

### 3.1. Tratamento de Arquivos e Armazenamento
*   **Formatos Suportados:** O Frontend validará inputs restritos a formulários seguros (ex: `.pdf`, `.doc`, `.docx`). Outros formatos serão sumariamente barrados na interface e revalidados no backend.
*   **Google Drive:** Ao fazer o upload, a aplicação salva o documento base no Google Drive do próprio usuário que o enviou, reduzindo os custos de storage da aplicação e garantindo privacidade.

### 3.2. Posicionamento das Assinaturas no Documento
*   **Opção Escolhida:** Adição simplificada no final do documento (Opção A).
*   **Como funciona:** A API do DocuSign será instruída a injetar automaticamente uma página genérica de assinaturas ao final do documento enviado, dispensando a necessidade de ler/calcular coordenadas X e Y e renderizar Canvas complexos no Frontend da nossa aplicação para posicionamento de *tags*.

### 3.3. Modalidade de Assinaturas (Remoto e Embutido)
O sistema suportará duas formas de assinatura na mesma modal, deixando o remetente escolher o fluxo por assinante:
*   **Remoto:** Padrão do DocuSign. O usuário recebe um e-mail com o link para assinar (quando não está presente).
*   **Embutido (Embedded):** Assinatura "aqui e agora". O Backend informará um `clientUserId` ao DocuSign e gerará uma URL instantânea (Recipient View URL) para redirecionar o assinante imediatamente ou abrir um iframe dentro da própria aplicação.

## 4. Fluxo Principal do Usuário (Jornada)

1.  **Acesso e Login:** Usuário entra na aplicação e faz o Login com o Google, concedendo permissões ao Google Drive (`https://www.googleapis.com/auth/drive.file`).
2.  **Upload:** O usuário seleciona o arquivo no seu computador para envio.
3.  **Configuração de Assinantes:** Uma modal é aberta onde o usuário adiciona N assinantes informando:
    *   Nome
    *   E-mail
    *   Tipo de Fluxo: "Assinar Presencialmente (Embutido)" ou "Enviar por E-mail (Remoto)"
4.  **Processamento:**
    *   O arquivo é salvo no Google Drive do usuário.
    *   A aplicação cria o Envelope no DocuSign anexando as páginas de assinatura genéricas.
    *   O estado do Envelope (Rascunho/Enviado) e dos Documentos/Assinantes é persistido no banco SQLite.
5.  **Assinatura Imediata (Se houver):** Se algum assinante foi marcado como "Embutido", o sistema apresenta a tela de assinatura do DocuSign em seguida.
6.  **Acompanhamento (Dashboard):** Um painel exibe o status em tempo real de cada envelope (Pendente, Parcialmente Assinado, Concluído) atualizado de forma assíncrona pelos Webhooks gerados pelo DocuSign Connect.

## 5. Metodologia de Desenvolvimento
O projeto será desenvolvido estritamente utilizando **Test-Driven Development (TDD)**. 
*   **Ciclo TDD:** Red, Green, Refactor. Os testes devem guiar o design da API e dos componentes.
*   **Cobertura:** Foco em testes unitários para a lógica de negócio (ex: cálculo de payload do DocuSign, lógicas de autenticação) e testes de integração para as rotas da API (Mockando as dependências externas como Google Drive e DocuSign).

## 6. Skills e Agentes Relevantes (IA)
Para garantir o máximo de qualidade neste projeto TDD, utilizaremos *Skills* e personas específicas de IA em fases distintas:
*   **QA Tester (Quality Assurance):** Focado estritamente na criação de casos de teste, edge-cases (ex: arquivos corrompidos, e-mails inválidos) e na validação do ciclo TDD antes da implementação real ser feita.
*   **Security Reviewer:** Como lidaremos com arquivos pessoais via Google Drive e assinaturas legais via DocuSign, usaremos um foco de segurança para garantir que o fluxo OAuth e os Webhooks estão blindados.
*   **UX/UI Developer:** Focado em criar uma interface fluida com `react-pdf` e animações de estado para o Dashboard, mantendo o código limpo no Next.js.
