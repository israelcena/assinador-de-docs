# [assinador-de-docs-docusign] OpenSpec Change Proposal

## 1. What are we building?
Um sistema web para orquestrar assinaturas via DocuSign, permitindo o upload de arquivos, 
a definição dinâmica de assinantes (remotos ou presenciais) e salvando os documentos no próprio Google Drive do usuário.

## 2. Why are we building it?
Para facilitar o fluxo de assinatura eletrônica, mantendo os custos de armazenamento baixos utilizando o Google Drive do usuário, 
e garantindo flexibilidade tanto para assinaturas remotas quanto para autoatendimento no local.

## 3. Scope
**In Scope:**
- Upload de documentos (PDF, DOCX) restritos
- Login com Google (Drive scopes)
- Modal para adição de assinantes
- Integração DocuSign (Criação de Envelope e Webhooks)
- Assinatura Remota e Embedded (Iframe/Redirect)
- TDD com Vitest, React Testing Library e Supertest

**Out of Scope:**
- Sistema complexo de renderização PDF no front-end para arrastar campos de assinatura (usaremos anexação no final do doc)
- Múltiplos provedores de armazenamento além do Google Drive
