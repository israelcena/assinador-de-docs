import { describe, it, expect } from 'vitest'
import { createEnvelopePayload } from '@/lib/docusign/payload'

describe('DocuSign Payload Generator', () => {
  it('should generate a valid envelope definition structure', () => {
    const signers = [
      { name: 'João Silva', email: 'joao@example.com', flowType: 'remote' as const },
      { name: 'Maria Santos', email: 'maria@example.com', flowType: 'embedded' as const }
    ]
    const documentBase64 = 'base64_string_here'
    const fileName = 'documento.pdf'

    const payload = createEnvelopePayload(signers, documentBase64, fileName)

    expect(payload.emailSubject).toBeDefined()
    expect(payload.status).toBe('sent')
    expect(payload.documents).toHaveLength(1)
    expect(payload.documents[0].documentBase64).toBe(documentBase64)
    expect(payload.documents[0].fileExtension).toBe('pdf')

    expect(payload.recipients.signers).toHaveLength(2)
    
    // Check first signer (remote)
    const s1 = payload.recipients.signers[0]
    expect(s1.name).toBe('João Silva')
    expect(s1.email).toBe('joao@example.com')
    expect(s1.tabs.signHereTabs[0].anchorString).toBe('[[SIGN_HERE_1]]')
    
    // Check second signer (embedded - has clientUserId)
    const s2 = payload.recipients.signers[1]
    expect(s2.clientUserId).toBeDefined()
    expect(s2.tabs.signHereTabs[0].anchorString).toBe('[[SIGN_HERE_2]]')
  })
})
