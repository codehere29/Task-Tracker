import { useRef } from 'react';
import type { Task } from '../../models/Task';
import { PRIORITY_COLORS, getDueDateMeta, getInitials, getAvatarColor } from '../../utils/taskUtils';
import { useDrag } from './DragProvider';

interface KanbanCardProps {
  task: Task;
}

export const KanbanCard = ({ task }: KanbanCardProps) => {
  const { label: dueDateLabel, className: dueDateClass } = getDueDateMeta(task.dueDate);
  const initials = getInitials(task.assignee.name);
  const avatarBg = getAvatarColor(task.assignee.name);
  const cardRef = useRef<HTMLDivElement>(null);
  const { dragState, startDrag } = useDrag();

  const isDragging = dragState.item?.taskId === task.id;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    
    const height = cardRef.current?.offsetHeight ?? 80;
    startDrag(
      { taskId: task.id, sourceStatus: task.status, cardHeight: height },
      e.clientX,
      e.clientY
    );
  };

  return (
    <div
      ref={cardRef}
      onPointerDown={handlePointerDown}
      className={`relative p-4 rounded-xl cursor-grab active:cursor-grabbing select-none touch-none group transition-all duration-300
                  glass-card
                  before:absolute before:inset-0 before:rounded-xl before:bg-white/[0.02] before:opacity-0 hover:before:opacity-100 before:transition-opacity
                  ${isDragging ? 'opacity-50 scale-[0.98] border-dashed border-[#5E6AD2]/60 shadow-none' : ''}`}
    >

      <div className="flex items-start justify-between mb-3 relative z-10">
        <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm shadow-sm ${PRIORITY_COLORS[task.priority]}`}>
          {task.priority}
        </span>
      </div>


      <p className="text-[14px] font-medium text-gray-100 leading-relaxed mb-5 relative z-10 group-hover:text-[#8C98F2] transition-colors duration-200">
        {task.title}
      </p>


      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2">
          <div
            className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold shadow-sm ring-2 ring-[#0E0F11] ${avatarBg}`}
            title={task.assignee.name}
          >
            {initials}
          </div>
        </div>
        <span className={`text-[11px] font-medium ${dueDateClass} bg-[#0E0F11]/50 px-2 py-1 rounded-md border border-white/[0.05]`}>{dueDateLabel}</span>
      </div>
    </div>
  );
};
