import type { Task, TaskStatus } from '../../models/Task';
import { KanbanCard } from './KanbanCard';
import { useDrag } from './DragProvider';

const COLUMN_COLORS: Record<TaskStatus, string> = {
  'To Do':       'border-t-[#8B8D91]',
  'In Progress': 'border-t-[#5E6AD2]',
  'In Review':   'border-t-[#F2C94C]',
  'Done':        'border-t-[#219653]',
};

const COLUMN_COUNT_COLORS: Record<TaskStatus, string> = {
  'To Do':       'bg-[#222326] text-[#8B8D91]',
  'In Progress': 'bg-[#5e6ad2]/10 text-[#5E6AD2]',
  'In Review':   'bg-[#F2C94C]/10 text-[#F2C94C]',
  'Done':        'bg-[#219653]/10 text-[#219653]',
};

interface KanbanColumnProps {
  status: TaskStatus;
  tasks: Task[];
}

const EmptyColumn = ({ status }: { status: TaskStatus }) => (
  <div className="flex flex-col items-center justify-center h-32 gap-3 opacity-60">
    <div className="w-10 h-10 rounded-full bg-[#18191B] border border-white/5 flex items-center justify-center text-xl">
      {status === 'Done' ? '✅' : '📋'}
    </div>
    <p className="text-xs text-gray-500 font-medium tracking-wide">No tasks yet</p>
  </div>
);

export const KanbanColumn = ({ status, tasks }: KanbanColumnProps) => {
  const { dragState } = useDrag();
  const isDragOver = dragState.overColumn === status && dragState.item !== null;
  const isValidDrop = dragState.item !== null && dragState.item.sourceStatus !== status;

  return (
    <div
      data-column={status}
      className={`flex flex-col rounded-2xl border-t-2 ${status === 'In Progress' ? 'border-t-[#4D7BFF] shadow-[0_0_24px_rgba(45,92,254,0.1)]' : COLUMN_COLORS[status]} 
                  glass min-w-[320px] w-[320px] mx-2 flex-shrink-0 max-h-full transition-all duration-300
                  ${isDragOver && isValidDrop ? 'ring-2 ring-[#4D7BFF]/60 bg-[#4D7BFF]/10 shadow-[0_0_32px_rgba(45,92,254,0.2)]' : ''}`}
    >

      <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.04]">
        <h3 className="font-semibold text-gray-100 text-sm tracking-wide">{status}</h3>
        <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md shadow-inner bg-[#0a0a0a] ring-1 ring-white/10 ${COLUMN_COUNT_COLORS[status].split(' ')[1]}`}>
          {tasks.length}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 min-h-[120px] scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">

        {isDragOver && isValidDrop && (
          <div
            className="rounded-lg border border-dashed border-[#5E6AD2]/50 bg-[#5E6AD2]/[0.05] flex-shrink-0 transition-all duration-200"
            style={{ height: dragState.item?.cardHeight ?? 80 }}
          />
        )}

        {tasks.length === 0 && !isDragOver ? (
          <EmptyColumn status={status} />
        ) : (
          tasks.map((task) => <KanbanCard key={task.id} task={task} />)
        )}
      </div>
    </div>
  );
};
