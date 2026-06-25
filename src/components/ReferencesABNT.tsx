import React, { useState } from "react";
import { BIBLIOGRAPHIC_REFERENCES } from "../data/questions";
import { playClickSound } from "../utils/audio";
import { Book, Copy, Check } from "lucide-react";

export default function ReferencesABNT() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    playClickSound();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 pb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="p-2.5 bg-amber-100 dark:bg-amber-900/30 text-amber-500 rounded-xl">
          <Book className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
            Referências Bibliográficas — Padrão ABNT
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Fontes científicas utilizadas na estruturação do currículo e das questões
          </p>
        </div>
      </div>

      <div className="grid gap-4">
        {BIBLIOGRAPHIC_REFERENCES.map((ref) => (
          <div
            key={ref.id}
            className="p-4 bg-slate-50 dark:bg-slate-900/40 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row gap-4 justify-between items-start transition-all hover:border-amber-200 dark:hover:border-amber-900/40 group"
          >
            <div className="space-y-2 flex-1">
              {/* Citation formatted */}
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200 select-all leading-relaxed font-mono">
                {ref.citation}
              </p>
              {ref.details && (
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal bg-amber-50/50 dark:bg-amber-950/10 p-2.5 rounded-lg border border-dashed border-amber-200/50 dark:border-amber-900/10">
                  <span className="font-semibold text-amber-600 dark:text-amber-400">Escopo de Estudo:</span> {ref.details}
                </p>
              )}
            </div>

            {/* Copy citation button */}
            <button
              onClick={() => handleCopy(ref.id, ref.citation)}
              className={`flex-shrink-0 flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all active:scale-95 ${
                copiedId === ref.id
                  ? "bg-green-500 border-green-500 text-white"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-amber-500 hover:text-amber-500"
              }`}
            >
              {copiedId === ref.id ? (
                <>
                  <span>✓</span>
                  <span>Copiado!</span>
                </>
              ) : (
                <>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-1-2-2V4c0-1.1.9-2 2-2h10c1 0 2 .9 2 2"/></svg>
                  <span>Copiar ABNT</span>
                </>
              )}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 rounded-xl bg-orange-500/10 border border-orange-500/20 text-xs text-orange-600 dark:text-orange-400 flex items-start gap-3">
        <span className="text-lg">💡</span>
        <div className="leading-relaxed">
          <p className="font-bold mb-1">Dica de Estudo Acadêmico:</p>
          <p>
            Estas referências abrangem leis federais (como a Lei do IOF e Lei das S.A.), livros acadêmicos reconhecidos (Samuelson, Assaf Neto, Higgins) e manuais práticos de administração de capital de giro. Você pode copiar as citações no padrão ABNT para utilizá-las em seus relatórios de faculdade, artigos e teses!
          </p>
        </div>
      </div>
    </div>
  );
}
