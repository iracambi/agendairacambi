import { Link } from "react-router-dom";

export default function FAB() {
  return (
    <Link
      to="/new"
      title="Lançar atividade"
      className="fixed bottom-24 right-6 w-16 h-16 bg-accent/80 dark:bg-accent/40 backdrop-blur-sm text-primary rounded-full shadow-lg hover:shadow-xl flex items-center justify-center active:scale-95 transition-all z-50"
    >
      <span className="material-symbols-outlined text-3xl">add</span>
    </Link>
  );
}