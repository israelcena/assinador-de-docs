// Mock Webhook Test
const { POST } = require('./src/app/api/webhooks/docusign/route');

async function testWebhook() {
  const mockPayload = {
    event: 'envelope-completed',
    data: {
      envelopeId: 'DS-MOCK-789-XYZ',
      status: 'completed'
    }
  };

  const req = {
    headers: {
      get: (name) => name === 'x-docusign-signature-v1' ? 'valid_hmac_mock' : null
    },
    json: async () => mockPayload
  };

  try {
    const response = await POST(req);
    const data = await response.json();
    console.log('Webhook Response:', data);
    if (data.received) {
       console.log('Test Passed');
       process.exit(0);
    } else {
       console.error('Test Failed - Not received');
       process.exit(1);
    }
  } catch (e) {
    console.error('Test Failed with error:', e);
    process.exit(1);
  }
}

testWebhook();
