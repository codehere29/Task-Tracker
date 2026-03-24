import { useEffect, useRef, useState, useCallback } from 'react';
import { useBoardStore } from '../store/useBoardStore';
import { getInitials, getAvatarColor } from '../utils/taskUtils';

interface CollabUser {
  id: string;
  name: string;
  viewingTaskId: string;
}

const MOCK_USERS: Omit<CollabUser, 'viewingTaskId'>[] = [
  { id: 'collab-1', name: 'Jordan Lee' },
  { id: 'collab-2', name: 'Alex Chen' },
  { id: 'collab-3', name: 'Sam Rivera' },
  { id: 'collab-4', name: 'Taylor Kim' },
];

const MAX_VISIBLE_AVATARS = 3;

export const CollabIndicator = () => {
  const { tasks } = useBoardStore();
  const [activeUsers, setActiveUsers] = useState<CollabUser[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);


  const refreshUsers = useCallback(() => {
    if (tasks.length === 0) return;


    const userCount = Math.floor(Math.random() * 3) + 2;
    const shuffled = [...MOCK_USERS].sort(() => Math.random() - 0.5).slice(0, userCount);

    const users: CollabUser[] = shuffled.map((user) => ({
      ...user,
      viewingTaskId: tasks[Math.floor(Math.random() * tasks.length)].id,
    }));

    setActiveUsers(users);
  }, [tasks]);

  useEffect(() => {
    refreshUsers();
    intervalRef.current = setInterval(refreshUsers, 4000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [refreshUsers]);

  const visible = activeUsers.slice(0, MAX_VISIBLE_AVATARS);
  const overflow = activeUsers.length - MAX_VISIBLE_AVATARS;

  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-gray-400 hidden sm:block tracking-wide">
        <span className="inline-block w-2 h-2 rounded-full bg-[#4D7BFF] animate-pulse mr-1 shadow-[0_0_10px_rgba(45,92,254,0.9)]" />
        {activeUsers.length} online
      </span>
      <div className="flex -space-x-2">
        {visible.map((user) => {
          const initials = getInitials(user.name);
          const bg = getAvatarColor(user.name);
          return (
            <div
              key={user.id}
              className={`w-8 h-8 rounded-full border-2 border-[#09090D] flex items-center justify-center
                          text-white text-[11px] font-bold ${bg} ring-1 ring-white/10 transition-all opacity-90 hover:opacity-100 shadow-lg`}
              title={`${user.name} is viewing`}
            >
              {initials}
            </div>
          );
        })}
        {overflow > 0 && (
          <div
            className="w-8 h-8 rounded-full border-2 border-[#09090D] bg-[#1A1A24] flex items-center justify-center
                          text-gray-300 text-[11px] font-bold shadow-lg"
          >
            +{overflow}
          </div>
        )}
      </div>
    </div>
  );
};


export const useCollabUsers = (taskId: string): CollabUser[] => {
  const [activeUsers, setActiveUsers] = useState<CollabUser[]>([]);

  useEffect(() => {

    const interval = setInterval(() => {
      const viewing = MOCK_USERS.filter(() => Math.random() > 0.75);
      setActiveUsers(viewing.map((u) => ({ ...u, viewingTaskId: taskId })));
    }, 3500);
    return () => clearInterval(interval);
  }, [taskId]);

  return activeUsers;
};
