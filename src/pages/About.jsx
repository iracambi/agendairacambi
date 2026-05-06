import { useState } from "react";
import { Link } from "react-router-dom";

const sections = [
  {
    id: "welcome",
    title: "🌿 Bem-vindo(a) ao AGENDA IRACAMBI",
    content: (
      <>
        <p className="mb-4">
          O <strong>AGENDA IRACAMBI</strong> substitui as listas de WhatsApp do{" "}
          <strong>Colegiado IRACAMBI®</strong>, organizando as atividades semanais
          de cada programa da Associação Amigos de Iracambi.
        </p>
        <p>
          Com esta ferramenta você pode lançar tarefas, acompanhar status, envolver
          pessoas, exportar relatórios e receber notificações – tudo integrado e
          com visual limpo.
        </p>
      </>
    ),
  },
  {
    id: "start",
    title: "🚀 Primeiros passos",
    content: (
      <ol className="list-decimal ml-5 space-y-2">
        <li>
          <strong>Selecione seu nome</strong> no menu superior direito. Ele
          identificará você nos comentários e edições.
        </li>
        <li>
          No computador, clique em{" "}
          <span className="bg-accent/20 text-primary dark:text-white px-2 py-0.5 rounded-full text-sm font-roboto">
            + Nova
          </span>{" "}
          no cabeçalho ou no botão flutuante (+) no celular para lançar atividades.
        </li>
        <li>
          No <strong>Dashboard</strong>, você vê a semana atual (segunda a sábado).
          Aos domingos o painel avança automaticamente.
        </li>
        <li>
          Use o menu <strong>Programas</strong> para ver um resumo colorido de cada setor.
        </li>
      </ol>
    ),
  },
  {
    id: "new-activity",
    title: "📋 Lançar Atividades",
    content: (
      <>
        <p className="mb-4">Dois modos disponíveis:</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="bg-surface dark:bg-white/5 p-4 rounded-xl">
            <h4 className="font-roboto text-label-md mb-2 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#075E54]">chat</span>
              Modo WhatsApp
            </h4>
            <p className="text-sm">
              Cole o texto do grupo. O sistema reconhece cabeçalhos como
              "Segunda:" etc. Caso não encontre, um botão{" "}
              <strong>"Usar modo Rápido"</strong> transfere o conteúdo.
            </p>
          </div>
          <div className="bg-surface dark:bg-white/5 p-4 rounded-xl">
            <h4 className="font-roboto text-label-md mb-2 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#F59E0B]">bolt</span>
              Modo Rápido
            </h4>
            <p className="text-sm">
              Preencha data, título e descrição. Adicione várias atividades e
              envolva outras pessoas.
            </p>
          </div>
        </div>
        <p className="text-sm">
          Em ambos os modos você pode{" "}
          <strong>marcar pessoas envolvidas</strong> – elas receberão notificação.
        </p>
        <p className="text-sm mt-2">
          Depois de publicar, um botão verde{" "}
          <span className="bg-[#25D366] text-white px-2 py-0.5 rounded-full text-xs font-roboto">
            Enviar via WhatsApp
          </span>{" "}
          gera um relatório formatado pronto para compartilhar.
        </p>
      </>
    ),
  },
  {
    id: "dashboard",
    title: "📊 Dashboard e navegação",
    content: (
      <>
        <p className="mb-4">O painel principal oferece:</p>
        <ul className="list-disc ml-5 space-y-2">
          <li>Setas verdes para trocar de semana; botão <strong>Hoje</strong> para voltar à semana atual.</li>
          <li>
            <strong>Filtros coloridos</strong> – cada programa tem sua cor.
            No computador, você pode <strong>arrastar</strong> a linha de filtros com o mouse.
          </li>
          <li>
            Os cards exibem o nome do programa, status, responsável e um ícone de
            compartilhamento. O círculo com as iniciais e a sombra ao passar o mouse
            herdam a cor do programa.
          </li>
          <li>
            Clique no card para ver detalhes, editar (se for o responsável) e
            visualizar o histórico.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "interaction",
    title: "💬 Interações e Edição",
    content: (
      <>
        <p className="mb-4">Dentro de uma atividade você pode:</p>
        <ul className="list-disc ml-5 space-y-2">
          <li><strong>Comentar</strong> – qualquer pessoa pode participar.</li>
          <li><strong>Alterar status</strong> – apenas o responsável ou autor.</li>
          <li><strong>Editar</strong> – modificar título, descrição, data e envolvidos.</li>
          <li><strong>Excluir</strong> – com uma confirmação visual (modal).</li>
        </ul>
        <p className="mt-4">
          Toda alteração fica registrada no <strong>Histórico de Atualizações</strong>,
          onde cada usuário aparece com uma cor distinta.
        </p>
      </>
    ),
  },
  {
    id: "notifications",
    title: "🔔 Notificações",
    content: (
      <>
        <p className="mb-4">
          O ícone de sino mostra um número quando há novidades para você.
          Você será notificado quando:
        </p>
        <ul className="list-disc ml-5 space-y-2">
          <li>Alguém comentar em uma atividade sua.</li>
          <li>Você for <strong>envolvido(a)</strong> em uma atividade.</li>
          <li>O status de uma atividade sua for alterado.</li>
        </ul>
        <p className="mt-4">Clique no sino para ver a lista e vá direto à atividade.</p>
      </>
    ),
  },
  {
    id: "export",
    title: "📤 Exportar para WhatsApp",
    content: (
      <p>
        Além do botão após a publicação, cada card possui um ícone de
        compartilhar que envia os dados daquela atividade. O relatório usa
        cabeçalho <strong>IRACAMBI - AGENDA DE ATIVIDADES</strong> e marcadores
        quadrados para cada dia.
      </p>
    ),
  },
  {
    id: "admin",
    title: "⚙️ Administração",
    content: (
      <>
        <p className="mb-4">
          No cabeçalho você encontrará ícones para:
        </p>
        <ul className="list-disc ml-5 space-y-2">
          <li>
            <span className="material-symbols-outlined align-middle">admin_panel_settings</span>{" "}
            <strong>Programas</strong> – criar, editar e definir líder.
          </li>
          <li>
            <span className="material-symbols-outlined align-middle">group</span>{" "}
            <strong>Pessoas</strong> – cadastrar membros.
          </li>
          <li>
            <span className="material-symbols-outlined align-middle">diversity_3</span>{" "}
            <strong>Líderes</strong> – visualizar e trocar rapidamente o líder de cada programa.
          </li>
          <li>
            <span className="material-symbols-outlined align-middle">settings</span>{" "}
            <strong>Configurações</strong> – ativar modo escuro.
          </li>
        </ul>
        <p className="mt-4">
          Todos os botões têm dicas (passe o mouse por cima para ver a descrição).
        </p>
      </>
    ),
  },
  {
    id: "tips",
    title: "💡 Dicas finais",
    content: (
      <>
        <p className="mb-4">
          - Os botões têm no mínimo <strong>44px</strong>, pensados para toque mobile.
        </p>
        <p className="mb-4">
          - O botão flutuante (+) no celular e o botão "+ Nova" no computador
          usam o mesmo efeito visual translúcido.
        </p>
        <p>
          🌳 Dúvidas? Acesse os ícones de administração ou procure a equipe de
          desenvolvimento.
        </p>
      </>
    ),
  },
];

export default function About() {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (id) => {
    setOpenSection(openSection === id ? null : id);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-0">
      <div className="mb-8">
        <h2 className="font-roboto text-headline-lg text-primary dark:text-white mb-2">
          Manual do AGENDA IRACAMBI
        </h2>
        <p className="font-roboto text-on-surface-variant dark:text-gray-400">
          Um guia rápido para todas as funcionalidades.
        </p>
      </div>

      <div className="space-y-4">
        {sections.map((section) => (
          <div
            key={section.id}
            className="bg-white dark:bg-white/5 border border-surface-variant dark:border-white/10 rounded-xl overflow-hidden"
          >
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full px-6 py-4 flex justify-between items-center text-left hover:bg-surface dark:hover:bg-white/5 transition-colors"
            >
              <span className="font-roboto text-headline-md text-primary dark:text-white">
                {section.title}
              </span>
              <span
                className={`material-symbols-outlined text-outline dark:text-gray-400 transition-transform duration-300 ${
                  openSection === section.id ? "rotate-180" : ""
                }`}
              >
                expand_more
              </span>
            </button>
            {openSection === section.id && (
              <div className="px-6 pb-6 font-roboto text-body-md text-on-surface dark:text-gray-200 leading-relaxed">
                {section.content}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <p className="text-label-sm text-outline dark:text-gray-500">
          🌱 Colegiado IRACAMBI®
        </p>
        <Link
          to="/"
          className="inline-block mt-4 px-6 py-2 rounded-full bg-accent text-primary font-roboto text-label-md hover:bg-yellow-400 transition-all active:scale-95"
        >
          Ir para o Dashboard
        </Link>
      </div>
    </div>
  );
}