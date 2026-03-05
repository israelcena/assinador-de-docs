import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { createEnvelopePayload } from "@/lib/docusign/payload";

// import prisma from "@/lib/prisma"; // Assumed

/**
 * API Route: /api/envelope
 * 
 * Flow:
 * 1. Ensure user is authenticated.
 * 2. Get list of signers and file metadata from body.
 * 3. Retrieve the file from Google Drive (or its base64 storage).
 * 4. Generate DocuSign payload with unique anchors.
 * 5. Call DocuSign eSignature REST API to create the envelope.
 * 6. Save the DocuSign Envelope ID in SQLite via Prisma.
 */
export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { signers, documentId, fileName, documentBase64 } = body;

    if (!signers || !documentId || !documentBase64) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Generate the envelope definition
    const payload = createEnvelopePayload(signers, documentBase64, fileName);

    // TODO: Integração com DocuSign REST API
    // const docuSignBaseUrl = `https://demo.docusign.net/restapi/v2.1/accounts/${process.env.DOCUSIGN_ACCOUNT_ID}/envelopes`;
    
    /* 
    const response = await fetch(docuSignBaseUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.DOCUSIGN_ACCESS_TOKEN}`
      },
      body: JSON.stringify(payload)
    });
    */

    // Mock successful DocuSign and Prisma persistence
    const docusignEnvelopeId = "DS-MOCK-789-XYZ";

    /*
    const envelope = await prisma.envelope.create({
      data: {
        docusignEnvelopeId,
        status: "sent",
        signers: {
          create: signers.map((s: any) => ({
             name: s.name,
             email: s.email,
             flowType: s.flowType
          }))
        }
      }
    });
    */

    return NextResponse.json({ 
      success: true, 
      envelopeId: "mock_local_id", 
      docusignEnvelopeId 
    });

  } catch (error: any) {
    console.error("Error creating envelope:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
