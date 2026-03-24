import { useMemo, useRef } from 'react';
import { useBoardStore } from '../../store/useBoardStore';
import { applyFilters, PRIORITY_BAR_COLORS } from '../../utils/taskUtils';

const DAY_WIDTH = 36;

export const TimelineView = () => {
  const { tasks, filters } = useBoardStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  const filteredTasks = useMemo(() => applyFilters(tasks, filters), [tasks, filters]);


  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  const monthEnd = new Date(today.getFullYear(), today.getMonth() + 2, 0); // last day of next month

  const totalDays = Math.ceil(
    (monthEnd.getTime() - monthStart.getTime()) / (1000 * 60 * 60 * 24)
  ) + 1;

  const totalWidth = totalDays * DAY_WIDTH;


  const todayOffset =
    Math.floor((today.getTime() - monthStart.getTime()) / (1000 * 60 * 60 * 24)) * DAY_WIDTH;


  const days = useMemo(() => {
    const result = [];
    for (let i = 0; i < totalDays; i++) {
      const d = new Date(monthStart);
      d.setDate(d.getDate() + i);
      result.push(d);
    }
    return result;
  }, [totalDays]);


  const getBarStyle = (task: { startDate?: string; dueDate: string }) => {
    const due = new Date(task.dueDate);
    due.setHours(0, 0, 0, 0);

    let start: Date;
    if (task.startDate) {
      start = new Date(task.startDate);
      start.setHours(0, 0, 0, 0);
    } else {

      start = new Date(due);
    }

    const clampedStart = start < monthStart ? monthStart : start;
    const clampedEnd = due > monthEnd ? monthEnd : due;

    const left =
      Math.floor((clampedStart.getTime() - monthStart.getTime()) / (1000 * 60 * 60 * 24)) * DAY_WIDTH;
    const width = Math.max(

      (Math.floor((clampedEnd.getTime() - clampedStart.getTime()) / (1000 * 60 * 60 * 24)) + 1) * DAY_WIDTH
    );

    return { left, width };
  };

  const isVisible = (task: { startDate?: string; dueDate: string }) => {
    const due = new Date(task.dueDate);
    const start = task.startDate ? new Date(task.startDate) : due;
    return due >= monthStart && start <= monthEnd;
  };

  const visibleTasks = useMemo(
    () => filteredTasks.filter(isVisible),
    [filteredTasks]
  );

  return (
    <div className="flex-1 flex flex-col overflow-hidden p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-200">Timeline</h2>
          <p className="text-sm text-gray-500">
            {monthStart.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })} —
            {' '}{monthEnd.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </p>
        </div>
        <span className="text-sm text-gray-500">
          {visibleTasks.length} tasks visible
        </span>
      </div>

      <div className="flex-1 glass rounded-2xl overflow-hidden flex flex-col mx-auto max-w-[1400px] w-full">

        <div
          ref={scrollRef}
          className="flex-1 overflow-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent"
        >
          <div style={{ minWidth: totalWidth + 200 }}>

            <div className="flex sticky top-0 z-20 bg-[#121214]/80 backdrop-blur-md border-b border-white/[0.06] shadow-sm">
              <div className="w-64 flex-shrink-0 px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest border-r border-white/[0.04]">
                Task
              </div>

              <div className="flex">
                {days.map((day, i) => {
                  const isToday = day.getTime() === today.getTime();
                  const isWeekend = day.getDay() === 0 || day.getDay() === 6;
                  return (
                    <div
                      key={i}
                      className={`flex-shrink-0 text-center border-r border-white/[0.02] py-3
                                  ${isToday ? 'bg-[#5E6AD2]/10 text-[#8C98F2] font-bold' : ''}
                                  ${isWeekend && !isToday ? 'bg-white/[0.01] text-gray-600' : 'text-gray-500 hover:bg-white/[0.02] transition-colors cursor-default'}`}
                      style={{ width: DAY_WIDTH }}
                    >
                      <div className="text-[10px] font-bold uppercase tracking-widest opacity-80 mt-0.5">
                        {day.toLocaleDateString('en-US', { weekday: 'narrow' })}
                      </div>
                      <div className="text-[12px] font-medium mt-1">{day.getDate()}</div>
                    </div>
                  );
                })}
              </div>
            </div>


            {visibleTasks.length === 0 ? (
              <div className="flex items-center justify-center h-40 text-gray-400 text-sm">
                No tasks in this date range.
              </div>
            ) : (
              visibleTasks.map((task) => {
                const { left, width } = getBarStyle(task);
                const isNoStart = !task.startDate;

                return (
                  <div
                    key={task.id}
                    className="flex items-center group border-b border-white/[0.02] hover:bg-white/[0.03] transition-colors"
                    style={{ height: 48 }}
                  >

                    <div className="w-64 flex-shrink-0 px-6 border-r border-white/[0.02]">
                      <p className="text-[13px] font-medium text-gray-300 truncate tracking-wide group-hover:text-white transition-colors">{task.title}</p>
                    </div>

                    <div className="relative flex-1" style={{ height: 48 }}>

                      <div
                        className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#4D7BFF] to-transparent shadow-[0_0_12px_rgba(45,92,254,0.8)] z-10"
                        style={{ left: todayOffset + DAY_WIDTH / 2 }}
                      />


                      <div
                        className={`absolute top-1/2 -translate-y-1/2 rounded-full h-5 
                                    flex items-center justify-center transition-all opacity-80 hover:opacity-100 shadow-sm cursor-pointer
                                    ${PRIORITY_BAR_COLORS[task.priority]}
                                    ${isNoStart ? 'rounded-md w-5 shadow-[0_0_12px_rgba(255,255,255,0.1)]' : ''}`}
                        style={{ left, width: isNoStart ? DAY_WIDTH : width }}
                        title={`${task.title} | ${task.priority}`}
                      >
                        {!isNoStart && width > 60 && (
                          <span className="text-white text-[10px] font-medium truncate px-2 drop-shadow-md">
                            {task.title}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
