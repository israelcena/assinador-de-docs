// DocuSign Payload Service
// Purpose: Create the envelope definition according to DocuSign eSignature API spec.

interface Signer {
    name: string;
    email: string;
    flowType: "remote" | "embedded";
}

/**
 * Creates the JSON payload for a DocuSign Envelope.
 * 
 * Flow:
 * 1. Build a document object with the base64 content.
 * 2. Create signers. For 'embedded' signers, add a clientUserId for recognition in the recipient view.
 * 3. Add tabs for each signer, using unique anchors.
 * 
 * TODO: Task 9 - Actually append blank pages to the PDF content using pdf-lib 
 * once the library is verified in the environment. For now, the anchors
 * go into the document.
 */
export function createEnvelopePayload(
    signers: Signer[],
    documentBase64: string,
    fileName: string
) {
    const fileExtension = fileName.split(".").pop() || "pdf";

    const docusignSigners = signers.map((signer, index) => {
        const id = (index + 1).toString();
        const result: any = {
            email: signer.email,
            name: signer.name,
            recipientId: id,
            routingOrder: id,
            tabs: {
                signHereTabs: [
                    {
                        anchorString: `[[SIGN_HERE_${id}]]`,
                        anchorUnits: "pixels",
                        anchorXOffset: "0",
                        anchorYOffset: "0",
                    },
                ],
            },
        };

        // For embedded signing, we need a clientUserId
        if (signer.flowType === "embedded") {
            result.clientUserId = id; // Unique ID per signer for this envelope
        }

        return result;
    });

    return {
        emailSubject: `Assinatura pendente: ${fileName}`,
        documents: [
            {
                documentBase64,
                name: fileName,
                fileExtension,
                documentId: "1",
            },
        ],
        recipients: {
            signers: docusignSigners,
        },
        status: "sent",
    };
}
