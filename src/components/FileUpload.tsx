"use client";

import { useState } from "react";

export function FileUpload() {
    const [file, setFile] = useState<File | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selected = e.target.files?.[0];
        if (!selected) return;

        const validTypes = [
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ];

        if (!validTypes.includes(selected.type)) {
            setError("Apenas arquivos .pdf, .doc e .docx são permitidos.");
            setFile(null);
            return;
        }

        setError(null);
        setFile(selected);
    };

    return (
        <div className="flex flex-col gap-4 p-4 border border-dashed border-gray-300 rounded-lg bg-gray-50">
            <label className="flex flex-col items-center justify-center w-full h-32 cursor-pointer hover:bg-gray-100 rounded-lg">
                <span className="text-gray-500 font-medium tracking-wide">
                    Clique ou arraste para fazer upload
                </span>
                <span className="text-gray-400 text-sm mt-1 mb-2">
                    Apenas PDF, DOC ou DOCX
                </span>
                <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={handleFileChange}
                />
            </label>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            {file && (
                <div className="flex bg-white shadow py-2 px-3 justify-between items-center rounded text-sm text-gray-700">
                    <span className="truncate max-w-[80%]">{file.name}</span>
                    <button
                        type="button"
                        onClick={() => setFile(null)}
                        className="text-red-500 hover:text-red-700 font-semibold text-xs"
                    >
                        Remover
                    </button>
                </div>
            )}
        </div>
    );
}
