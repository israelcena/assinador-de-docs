"use client";

import { useState } from "react";
import { User, Mail, Send, Monitor, X } from "lucide-react";

interface Signer {
  name: string;
  email: string;
  flowType: "remote" | "embedded";
}

interface SignerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (signer: Signer) => void;
}

export function SignerModal({ isOpen, onClose, onAdd }: SignerModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [flowType, setFlowType] = useState<"remote" | "embedded">("remote");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    onAdd({ name, email, flowType });
    setName("");
    setEmail("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 animate-in zoom-in-95 duration-200">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 py-6 px-8 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white tracking-tight">Novo Assinante</h2>
          <button 
            onClick={onClose}
            className="text-white/80 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <User size={14} className="text-blue-500" /> Nome Completo
              </label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: João da Silva"
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none text-gray-800 placeholder:text-gray-400"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Mail size={14} className="text-blue-500" /> E-mail
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="exemplo@email.com"
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none text-gray-800 placeholder:text-gray-400"
              />
            </div>

            <div className="space-y-2 pt-2">
              <label className="text-sm font-semibold text-gray-700">Fluxo de Assinatura</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFlowType("remote")}
                  className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-sm font-medium transition-all ${
                    flowType === "remote" 
                      ? "bg-blue-50 border-blue-600 text-blue-700 shadow-sm"
                      : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                >
                  <Send size={16} /> Remoto (E-mail)
                </button>
                <button
                  type="button"
                  onClick={() => setFlowType("embedded")}
                  className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-sm font-medium transition-all ${
                    flowType === "embedded"
                      ? "bg-blue-50 border-blue-600 text-blue-700 shadow-sm"
                      : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                >
                  <Monitor size={16} /> Presencial
                </button>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50 rounded-xl transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-500/30 transition-all active:scale-[0.98]"
            >
              Adicionar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
