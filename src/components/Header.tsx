import { useBoardStore } from '../store/useBoardStore';
import type { ViewType } from '../store/useBoardStore';
import { CollabIndicator } from './CollabIndicator';

const views: ViewType[] = ['Kanban', 'List', 'Timeline'];

const VIEW_ICONS: Record<ViewType, string> = {
  Kanban: '⊞',
  List: '☰',
  Timeline: '▬',
};

export const Header = () => {
  const { activeView, setActiveView, tasks } = useBoardStore();

  return (
    <header className="glass-elevated !border-t-0 !border-x-0 px-6 py-4 flex items-center justify-between z-20 relative">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center shine-blue">
          <span className="text-white text-sm font-black italic">T</span>
        </div>
        <div>
          <h1 className="text-sm font-semibold text-gray-100 tracking-tight leading-none">Project Tracker</h1>
          <p className="text-[11px] text-secondary mt-0.5">{tasks.length} tasks</p>
        </div>
      </div>

      <nav className="flex items-center glass p-1 rounded-xl gap-1 shadow-inner backdrop-blur-md">
        {views.map((view) => (
          <button
            key={view}
            onClick={() => setActiveView(view)}
            className={`
              px-4 py-1.5 text-xs font-bold rounded-lg transition-all duration-300 flex items-center gap-2
              ${activeView === view
                ? 'bg-[#18181A] text-white shadow-lg ring-1 ring-white/10'
                : 'text-gray-500 hover:text-gray-300 hover:bg-white/[0.04]'
              }
            `}
          >
            <span className={activeView === view ? 'text-[#4D7BFF] drop-shadow-[0_0_8px_rgba(45,92,254,0.8)]' : ''}>{VIEW_ICONS[view]}</span>
            {view}
          </button>
        ))}
      </nav>

      <CollabIndicator />
    </header>
  );
};
