# [assinador-de-docs-docusign] Implementation Tasks

As tarefas abaixo devem ser desenvolvidas com Test-Driven Development (TDD).

## Fase 1: Setup e Autenticação
- [x] 1. Inicializar Next.js + TailwindCSS + shadcn/ui.
- [x] 2. Configurar o Prisma Schema com SQLite (Tabelas Envelope, Document e Signer).
- [x] 3. Configurar Auth.js (NextAuth) com Google Provider requisitando o escopo do Google Drive.
- [x] 4. (TDD) Criar testes para garantir restrição de acesso a rotas protegidas.

## Fase 2: Upload e Google Drive
- [x] 5. Criar UI Component: `FileUpload` aceitando apenas `.pdf, .doc, .docx`.
- [x] 6. (TDD) API Route: `/api/upload` - Testar o upload recebendo o Auth session e enviando o arquivo para a API do Google Drive do usuário.
- [x] 7. Salvar meta-dados do documento via Prisma.

## Fase 3: Assinantes e DocuSign
- [x] 8. Criar UI Component: `SignerModal` para captar Nome, E-mail e fluxos (Remoto vs Embutido).
- [x] 9. (TDD) O core do Payload: Criar função/serviço que monta o payload do DocuSign criando páginas em branco no documento base para adicionar o *SignHereTab*.
- [x] 10. API Route: `/api/envelope` - Integração com o DocuSign eSignature Node SDK para disparar o envelope, persistindo no Prisma.

## Fase 4: Experiência do Usuário (Painel e Webhooks)
- [x] 11. (TDD) API Route: `/api/webhooks/docusign` - Receber atualizações do DocuSign e atualizar status no banco SQLite via Prisma. Testar com mock de eventos locais.
- [x] 12. UI Component: `Dashboard` para ver histórico de Documentos e o andamento das assinaturas.
- [x] 13. UI Component/Page: Roteamento interativo do fluxo Embedded abrindo a janela do DocuSign via Recipient View URL.

## Fase 5: Qualidade
- [x] 14. QA e Security Review completos contra os fluxos implementados.
