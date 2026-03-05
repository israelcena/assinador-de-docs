"use client";

import { FileText, CheckCircle2, Clock, MoreVertical, ExternalLink } from "lucide-react";

interface DocumentStatus {
    id: string;
    name: string;
    status: "sent" | "delivered" | "completed" | "declined" | "voided";
    updatedAt: string;
    signersCount: number;
    signedCount: number;
}

const mockDocs: DocumentStatus[] = [
    { id: "1", name: "Contrato de Prestação de Serviços.pdf", status: "sent", updatedAt: "2024-03-04 14:30", signersCount: 3, signedCount: 1 },
    { id: "2", name: "NDA - Projeto Alpha.docx", status: "completed", updatedAt: "2024-03-02 10:15", signersCount: 2, signedCount: 2 },
    { id: "3", name: "Termo de Aceite Galeria.pdf", status: "declined", updatedAt: "2024-03-01 16:45", signersCount: 1, signedCount: 0 }
];

const statusConfig = {
    sent: { label: "Enviado", color: "bg-blue-100 text-blue-700 border-blue-200", icon: Clock },
    delivered: { label: "Entregue", color: "bg-amber-100 text-amber-700 border-amber-200", icon: Clock },
    completed: { label: "Concluído", color: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: CheckCircle2 },
    declined: { label: "Recusado", color: "bg-rose-100 text-rose-700 border-rose-200", icon: CheckCircle2 },
    voided: { label: "Anulado", color: "bg-gray-100 text-gray-700 border-gray-200", icon: CheckCircle2 },
};

export function Dashboard() {
    return (
        <div className="w-full max-w-5xl mx-auto space-y-8 p-6">
            <header className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Dashboard</h1>
                    <p className="text-gray-500 mt-1">Acompanhe o status das suas solicitações de assinatura.</p>
                </div>
                <div className="flex bg-gray-100 p-1 rounded-lg">
                    <button className="px-4 py-1.5 text-sm font-medium bg-white shadow-sm rounded-md text-gray-900">Todos</button>
                    <button className="px-4 py-1.5 text-sm font-medium text-gray-500 hover:text-gray-700">Pendentes</button>
                </div>
            </header>

            <div className="grid grid-cols-1 gap-4">
                {mockDocs.map((doc) => {
                    const cfg = statusConfig[doc.status];
                    const StatusIcon = cfg.icon;
                    const progress = (doc.signedCount / doc.signersCount) * 100;

                    return (
                        <div key={doc.id} className="group relative bg-white border border-gray-200 rounded-2xl p-5 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300">
                            <div className="flex items-start justify-between">
                                <div className="flex gap-4">
                                    <div className="p-3 bg-gray-50 rounded-xl group-hover:bg-blue-50 transition-colors">
                                        <FileText className="text-gray-400 group-hover:text-blue-500 transition-colors" size={24} />
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="font-bold text-gray-900 group-hover:text-blue-700 transition-colors">{doc.name}</h3>
                                        <div className="flex items-center gap-3 text-xs text-gray-400 font-medium">
                                            <span>Atualizado em {doc.updatedAt}</span>
                                            <span className="w-1 h-1 bg-gray-300 rounded-full" />
                                            <span>{doc.signersCount} assinantes</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <span className={`px-3 py-1 text-xs font-bold rounded-full border ${cfg.color} flex items-center gap-1.5`}>
                                        <StatusIcon size={12} /> {cfg.label}
                                    </span>
                                    <button className="p-2 hover:bg-gray-100 rounded-full text-gray-400">
                                        <MoreVertical size={18} />
                                    </button>
                                </div>
                            </div>

                            <div className="mt-6 flex items-center gap-4">
                                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-blue-600 rounded-full transition-all duration-1000"
                                        style={{ width: `${progress}%` }}
                                    />
                                </div>
                                <span className="text-xs font-bold text-gray-600 w-12 text-right">
                                    {doc.signedCount}/{doc.signersCount}
                                </span>
                            </div>

                            <div className="mt-4 pt-4 border-t border-gray-50 flex justify-end">
                                <button className="flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors">
                                    Ver Detalhes <ExternalLink size={14} />
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
