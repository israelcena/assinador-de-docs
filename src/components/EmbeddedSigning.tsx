"use client";

import { useState, useEffect } from "react";
import { Loader2, ArrowLeft, Shield } from "lucide-react";

interface EmbeddedSigningProps {
    envelopeId: string;
    recipientId: string;
}

export default function EmbeddedSigning({ envelopeId, recipientId }: EmbeddedSigningProps) {
    const [url, setUrl] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Logic to fetch the Recipient View URL from our API
        const fetchViewUrl = async () => {
            try {
                // Mocking the call to /api/envelope/view
                await new Promise(r => setTimeout(r, 1500));
                setUrl("https://demo.docusign.net/Member/Signing/PlaceholderUrl"); // Mock
            } catch (err) {
                console.error("Error fetching view URL", err);
            } finally {
                setLoading(false);
            }
        };

        fetchViewUrl();
    }, [envelopeId, recipientId]);

    return (
        <div className="flex flex-col h-screen bg-gray-50 overflow-hidden">
            {/* Header bar for premium experience */}
            <header className="bg-white border-b px-6 py-4 flex items-center justify-between shadow-sm z-10">
                <div className="flex items-center gap-3">
                    <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <ArrowLeft size={20} className="text-gray-600" />
                    </button>
                    <div>
                        <h2 className="font-bold text-gray-900 leading-none">Ambiente Seguro de Assinatura</h2>
                        <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold mt-1">
                            <Shield size={12} /> Protegido por DocuSign eSignature
                        </div>
                    </div>
                </div>
                <button
                    onClick={() => window.close()}
                    className="px-6 py-2 bg-gray-900 text-white rounded-lg text-sm font-bold shadow-lg hover:bg-black transition-all"
                >
                    Encerrar Sessão
                </button>
            </header>

            {/* Main content - the Iframe container */}
            <main className="flex-1 relative bg-gray-100 flex items-center justify-center p-4">
                {loading ? (
                    <div className="text-center space-y-4">
                        <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto" />
                        <div className="text-gray-500 font-medium">Preparando seu documento...</div>
                    </div>
                ) : url ? (
                    <div className="w-full h-full bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden relative">
                        <iframe
                            src={url}
                            className="w-full h-full border-0"
                            title="DocuSign Signature"
                        />
                    </div>
                ) : (
                    <div className="text-red-500 font-bold">Erro ao carregar o ambiente de assinatura.</div>
                )}
            </main>

            {/* Info Footer */}
            <footer className="bg-white border-t px-8 py-3 text-[10px] text-gray-400 font-medium flex justify-between items-center uppercase tracking-widest">
                <span>ID do Envelope: {envelopeId}</span>
                <span>© 2024 Assinador de Documentos - Todos os direitos reservados</span>
            </footer>
        </div>
    );
}
