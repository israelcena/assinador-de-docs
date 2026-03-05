const { createEnvelopePayload } = require('./src/lib/docusign/payload');

const signers = [
    { name: 'João Silva', email: 'joao@example.com', flowType: 'remote' },
    { name: 'Maria Santos', email: 'maria@example.com', flowType: 'embedded' }
];
const doc = 'base64';
const name = 'test.pdf';

try {
    const payload = createEnvelopePayload(signers, doc, name);
    console.log('Test Passed');
    console.log('Result payload count:', payload.recipients.signers.length);
    process.exit(0);
} catch (e) {
    console.error('Test Failed', e);
    process.exit(1);
}
