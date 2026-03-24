import {
  createContext,
  useContext,
  useRef,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from 'react';
import type { TaskStatus } from '../../models/Task';
import { useBoardStore } from '../../store/useBoardStore';

interface DragItem {
  taskId: string;
  sourceStatus: TaskStatus;
  cardHeight: number;
}

interface DragState {
  item: DragItem | null;
  overColumn: TaskStatus | null;
  overIndex: number | null;
}

interface DragContextValue {
  dragState: DragState;
  startDrag: (item: DragItem, startX: number, startY: number) => void;
  setOverColumn: (status: TaskStatus | null, index: number | null) => void;
  endDrag: () => void;
}

const DragContext = createContext<DragContextValue | null>(null);

export const useDrag = () => {
  const ctx = useContext(DragContext);
  if (!ctx) throw new Error('useDrag must be used within DragProvider');
  return ctx;
};

export const DragProvider = ({ children }: { children: ReactNode }) => {
  const { moveTask } = useBoardStore();

  const [dragState, setDragState] = useState<DragState>({
    item: null,
    overColumn: null,
    overIndex: null,
  });
  const ghostRef = useRef<HTMLDivElement>(null);
  
  const activeDragRef = useRef<{ item: DragItem | null; overColumn: TaskStatus | null }>({
    item: null,
    overColumn: null,
  });

  const startDrag = useCallback(
    (item: DragItem, startX: number, startY: number) => {
      activeDragRef.current = { item, overColumn: item.sourceStatus };
      
      setDragState({
        item,
        overColumn: item.sourceStatus,
        overIndex: null,
      });

      requestAnimationFrame(() => {
        if (ghostRef.current) {
          ghostRef.current.style.transform = `translate(${startX - 128}px, ${startY - 30}px) rotate(3deg)`;
        }
      });
    },
    []
  );

  const setOverColumn = useCallback(
    (status: TaskStatus | null, index: number | null) => {
      setDragState((prev) => ({ ...prev, overColumn: status, overIndex: index }));
    },
    []
  );

  const endDrag = useCallback(() => {
    const { item, overColumn } = activeDragRef.current;
    
    if (item && overColumn && overColumn !== item.sourceStatus) {
      moveTask(item.taskId, overColumn);
    }
    
    // Reset global drag state
    activeDragRef.current = { item: null, overColumn: null };
    setDragState({
      item: null,
      overColumn: null,
      overIndex: null,
    });
  }, [moveTask]);

  useEffect(() => {
    if (!dragState.item) return;

    const onMove = (e: PointerEvent) => {
      if (ghostRef.current) {
        ghostRef.current.style.transform = `translate(${e.clientX - 128}px, ${e.clientY - 30}px) rotate(3deg)`;
        
        const el = document.elementFromPoint(e.clientX, e.clientY);
        const columnEl = el?.closest('[data-column]');
        
        if (columnEl) {
          const status = columnEl.getAttribute('data-column') as TaskStatus;
          if (activeDragRef.current.overColumn !== status) {
            activeDragRef.current.overColumn = status;
            setOverColumn(status, null);
          }
        } else if (activeDragRef.current.overColumn !== null) {
          activeDragRef.current.overColumn = null;
          setOverColumn(null, null);
        }
      }
    };

    const onUp = () => endDrag();

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [dragState.item, endDrag]);

  return (
    <DragContext.Provider value={{ dragState, startDrag, setOverColumn, endDrag }}>
      {children}
      {dragState.item && (
        <div
          ref={ghostRef}
          className="fixed pointer-events-none z-50 w-[280px] opacity-100 shadow-[0_20px_40px_rgba(0,0,0,0.5)] top-0 left-0 transition-transform ease-out"
        >
          <div className="surface-elevated p-3.5 rounded-lg border border-[#5E6AD2]/50 shadow-2xl">
            <p className="text-[13px] font-medium text-gray-200 truncate tracking-tight">Dragging item…</p>
          </div>
        </div>
      )}
    </DragContext.Provider>
  );
};
