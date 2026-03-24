import { useBoardStore } from './store/useBoardStore';
import { Header } from './components/Header';
import { FilterBar } from './components/FilterBar';
import { KanbanBoard } from './features/board/KanbanBoard';
import { ListView } from './features/list/ListView';
import { TimelineView } from './features/timeline/TimelineView';
import { useUrlSync } from './utils/useUrlSync';

function App() {
  const activeView = useBoardStore((state) => state.activeView);

  useUrlSync();

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden relative">
      <Header />
      <FilterBar />

      <main className="flex-1 flex overflow-hidden relative z-10">
        {activeView === 'Kanban' && <KanbanBoard />}
        {activeView === 'List' && <ListView />}
        {activeView === 'Timeline' && <TimelineView />}
      </main>
    </div>
  );
}

export default App;
