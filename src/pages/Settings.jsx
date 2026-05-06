import { useTheme } from "../context/ThemeContext";

export default function Settings() {
  const { dark, toggleDark } = useTheme();

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="font-epilogue text-headline-lg text-primary mb-6">Configurações</h2>
      <div className="bg-white dark:bg-stone-800 rounded-xl border border-stone-200 dark:border-stone-700 p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-space text-label-md text-primary dark:text-stone-200">Modo escuro</p>
            <p className="text-sm text-on-surface-variant dark:text-stone-400">Ativar o tema escuro para leitura noturna.</p>
          </div>
          <button
            onClick={toggleDark}
            className={`w-12 h-6 rounded-full transition-colors ${dark ? "bg-primary" : "bg-stone-300"}`}
          >
            <div className={`w-5 h-5 rounded-full bg-white shadow-sm transform transition-transform ${dark ? "translate-x-6" : "translate-x-0.5"}`} />
          </button>
        </div>
      </div>
    </div>
  );
}