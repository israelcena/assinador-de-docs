# [assinador-de-docs-docusign] Design Document

## Architecture Overview
A aplicação usará Next.js (App Router) como Fullstack. Teremos o Frontend interagindo com o usuário e a camada de API Route do Next.js lidando com o Google Drive e DocuSign eSignature API. O ORM Prisma fará a ponte com o SQLite.

## Data Models
**Envelope:**
- `id`: String (UUID)
- `docusignEnvelopeId`: String
- `status`: String (draft, sent, delivered, completed, declined, voided)
- `createdAt`: DateTime
- `updatedAt`: DateTime

**Document:**
- `id`: String (UUID)
- `envelopeId`: String (FK => Envelope.id)
- `name`: String
- `mimeType`: String
- `googleDriveFileId`: String

**Signer:**
- `id`: String (UUID)
- `envelopeId`: String (FK => Envelope.id)
- `name`: String
- `email`: String
- `flowType`: String (remote | embedded)
- `status`: String (pending | signed)

## Key Integrations
1. **Google Drive API**: Salvará o documento carregado usando o Token OAuth armazenado do usuário via NextAuth.
2. **DocuSign eSignature API**: Cria o Envelope anexando páginas em branco no final para as assinaturas. Gera URL para os assinantes de fluxo *embedded*.
3. **DocuSign Connect (Webhooks)**: Rota `/api/webhooks/docusign` para receber HMAC validation e parse de XML/JSON para atualizar o status no SQLite.

## Security Considerations
- Autenticação e Autorização restritas pelo Auth.js.
- Escopos sensíveis do Drive isolados ao e-mail do próprio usuário.
- Validação no server-side dos arquivos permitidos (.pdf, .doc, .docx).
- O Webhook do DocuSign usará HMAC para verificar a assinatura e a origem.
