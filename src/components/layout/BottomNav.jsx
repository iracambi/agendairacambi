import { NavLink } from "react-router-dom";

export default function BottomNav() {
  const linkClasses = ({ isActive }) =>
    `flex flex-col items-center justify-center ${
      isActive ? "text-primary font-bold" : "text-stone-400"
    } hover:text-primary transition-colors group`;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full bg-white z-50 border-t border-stone-100 shadow-[0_-4px_20px_-5px_rgba(45,79,30,0.05)] px-4 py-3 pb-safe flex justify-around items-center">
      <NavLink to="/" className={linkClasses} end>
        <span className="material-symbols-outlined mb-1">calendar_view_week</span>
        <span className="font-epilogue text-[10px] font-medium uppercase tracking-widest">Agenda</span>
      </NavLink>
      <NavLink to="/new" className={linkClasses}>
        <span className="material-symbols-outlined mb-1">add_circle</span>
        <span className="font-epilogue text-[10px] font-medium uppercase tracking-widest">Novo</span>
      </NavLink>
      <NavLink to="/history" className={linkClasses}>
        <span className="material-symbols-outlined mb-1">history</span>
        <span className="font-epilogue text-[10px] font-medium uppercase tracking-widest">Histórico</span>
      </NavLink>
      <NavLink to="/programs" className={linkClasses}>
        <span className="material-symbols-outlined mb-1">account_tree</span>
        <span className="font-epilogue text-[10px] font-medium uppercase tracking-widest">Programas</span>
      </NavLink>
    </nav>
  );
}