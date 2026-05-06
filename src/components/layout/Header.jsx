import { Link } from "react-router-dom";
import { useCurrentUser } from "../../context/CurrentUserContext";
import { useNotifications } from "../../hooks/useNotifications";
import { format } from "date-fns";

export default function Header() {
  const { currentUser, persons, selectUser } = useCurrentUser();
  const { notifications, unreadCount, open, toggleOpen, dropdownRef } = useNotifications(currentUser);

  return (
    <header className="bg-white/90 dark:bg-dark-background/30 backdrop-blur-md sticky top-0 z-50 border-b border-surface-variant dark:border-white/10 font-roboto">
      <div className="flex justify-between items-center w-full px-4 md:px-6 py-5 max-w-7xl mx-auto">
        {/* Logo e nome */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/logo.webp"
            alt="Iracambi"
            className="h-12 md:h-14 w-auto object-contain"
          />
          <h1 className="text-xl md:text-2xl font-black text-primary dark:text-white tracking-tighter leading-none">
            AGENDA IRACAMBI
          </h1>
        </Link>

        <div className="flex items-center gap-2 md:gap-3">
          {/* Botão + Nova */}
          <Link
            to="/new"
            title="Lançar atividade"
            className="hidden md:flex items-center gap-1.5 text-primary dark:text-white font-roboto text-label-sm hover:text-primary-light transition-all shadow-sm hover:shadow-md px-4 py-2 rounded-full bg-white/80 dark:bg-white/10 backdrop-blur-sm"
          >
            <span className="material-symbols-outlined text-[22px]">add_circle</span>
            Nova
          </Link>

          {/* Configurações */}
          <Link
            to="/settings"
            title="Configurações"
            className="p-2.5 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full min-h-[50px] min-w-[50px] flex items-center justify-center transition-colors text-gray-500 dark:text-gray-300 shadow-sm bg-white/50 dark:bg-white/5 backdrop-blur-sm"
          >
            <span className="material-symbols-outlined text-[22px]">settings</span>
          </Link>

          {/* Programas */}
          <Link
            to="/admin/programs"
            title="Gerenciar programas"
            className="p-2.5 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full min-h-[50px] min-w-[50px] flex items-center justify-center transition-colors text-gray-500 dark:text-gray-300 shadow-sm bg-white/50 dark:bg-white/5 backdrop-blur-sm"
          >
            <span className="material-symbols-outlined text-[22px]">admin_panel_settings</span>
          </Link>

          {/* Pessoas */}
          <Link
            to="/admin/persons"
            title="Gerenciar pessoas"
            className="p-2.5 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full min-h-[50px] min-w-[50px] flex items-center justify-center transition-colors text-gray-500 dark:text-gray-300 shadow-sm bg-white/50 dark:bg-white/5 backdrop-blur-sm"
          >
            <span className="material-symbols-outlined text-[22px]">group</span>
          </Link>

          {/* Líderes */}
          <Link
            to="/admin/leaders"
            title="Gerenciar líderes"
            className="p-2.5 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full min-h-[50px] min-w-[50px] flex items-center justify-center transition-colors text-gray-500 dark:text-gray-300 shadow-sm bg-white/50 dark:bg-white/5 backdrop-blur-sm"
          >
            <span className="material-symbols-outlined text-[22px]">diversity_3</span>
          </Link>

          {/* Seletor de usuário */}
          <select
            value={currentUser?.id || ""}
            onChange={(e) => {
              const selected = persons.find((p) => p.id === e.target.value);
              if (selected) selectUser(selected);
            }}
            title="Selecionar seu nome"
            className="bg-surface dark:bg-white/5 border-b-2 border-primary/20 focus:border-accent outline-none py-2.5 px-3.5 rounded-t-lg text-sm font-roboto text-on-surface dark:text-gray-200"
          >
            <option value="">Seu nome</option>
            {persons.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>

          {/* Notificações */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={toggleOpen}
              title="Notificações"
              className="p-2.5 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full min-h-[50px] min-w-[50px] flex items-center justify-center transition-colors text-gray-500 dark:text-gray-300 relative shadow-sm bg-white/50 dark:bg-white/5 backdrop-blur-sm"
            >
              <span className="material-symbols-outlined text-[22px]">notifications</span>
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[20px] h-[20px] bg-accent text-primary text-[11px] font-bold rounded-full flex items-center justify-center px-1">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </button>

            {open && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-white/10 backdrop-blur-md border border-surface-variant dark:border-white/10 rounded-xl shadow-lg z-50 max-h-80 overflow-y-auto">
                <div className="p-3 border-b border-surface-variant dark:border-white/10">
                  <p className="font-roboto text-label-md text-primary dark:text-white font-semibold">
                    Notificações
                  </p>
                </div>
                {notifications.length === 0 ? (
                  <div className="p-4 text-center text-sm text-on-surface dark:text-gray-300">
                    Nenhuma notificação.
                  </div>
                ) : (
                  <ul className="divide-y divide-surface-variant dark:divide-white/10">
                    {notifications.map((notif) => (
                      <li
                        key={notif.id}
                        className="odd:bg-stone-50 dark:odd:bg-white/5 even:bg-white dark:even:bg-transparent p-3 hover:bg-gray-50 dark:hover:bg-white/10"
                      >
                        <Link
                          to={`/activity/${notif.activity?.id}`}
                          onClick={toggleOpen}
                          className="block"
                        >
                          <div className="flex justify-between items-start">
                            <span className="text-xs font-bold text-primary dark:text-white">
                              {notif.type === "comment"
                                ? "Comentário"
                                : notif.type === "involvement"
                                ? "Envolvimento"
                                : notif.type === "reminder"
                                ? "Lembrete"
                                : "Status"}
                            </span>
                            <span className="text-[10px] text-outline dark:text-gray-400">
                              {format(new Date(notif.created_at), "dd/MM HH:mm")}
                            </span>
                          </div>
                          <p className="text-sm text-on-surface dark:text-gray-200 mt-1 truncate">
                            <span className="font-medium">{notif.person?.name}</span> em{" "}
                            <span className="italic">{notif.activity?.title}</span>
                          </p>
                          <p className="text-xs text-outline dark:text-gray-400 mt-1 truncate">
                            {notif.content}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}