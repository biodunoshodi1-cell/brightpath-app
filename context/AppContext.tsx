import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { DEFAULT_ROUTINE, RoutineTask } from "../constants/data";

interface GameProgress {
  stage: number;
  highScore: number;
}

interface AppState {
  childName: string;
  totalStars: number;
  todayStars: number;
  currentEmotion: number;
  routineTasks: RoutineTask[];
  completedTaskIds: string[];
  nowTask: RoutineTask | null;
  nextTask: RoutineTask | null;
  gameProgress: Record<string, GameProgress>;
}

interface AppContextType extends AppState {
  setChildName: (name: string) => void;
  addStars: (count: number) => void;
  setEmotion: (level: number) => void;
  completeTask: (id: string) => void;
  uncompleteTask: (id: string) => void;
  resetDailyProgress: () => void;
  setNowNext: (now: RoutineTask | null, next: RoutineTask | null) => void;
  updateGameProgress: (gameId: string, stage: number, score: number) => void;
  addRoutineTask: (task: RoutineTask) => void;
  removeRoutineTask: (id: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

const STORAGE_KEY = "brightpath_v1";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>({
    childName: "Star Learner",
    totalStars: 0,
    todayStars: 0,
    currentEmotion: 3,
    routineTasks: DEFAULT_ROUTINE,
    completedTaskIds: [],
    nowTask: DEFAULT_ROUTINE[0] ?? null,
    nextTask: DEFAULT_ROUTINE[1] ?? null,
    gameProgress: {},
  });

  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as Partial<AppState>;
          setState((prev) => ({ ...prev, ...parsed }));
        }
      } catch {
        // ignore
      }
    })();
  }, []);

  const persist = (next: AppState) => {
    AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        childName: next.childName,
        totalStars: next.totalStars,
        gameProgress: next.gameProgress,
        routineTasks: next.routineTasks,
        nowTask: next.nowTask,
        nextTask: next.nextTask,
      })
    ).catch(() => {});
  };

  const setChildName = useCallback((name: string) => {
    setState((prev) => {
      const next = { ...prev, childName: name };
      persist(next);
      return next;
    });
  }, []);

  const addStars = useCallback((count: number) => {
    setState((prev) => {
      const next = {
        ...prev,
        totalStars: prev.totalStars + count,
        todayStars: prev.todayStars + count,
      };
      persist(next);
      return next;
    });
  }, []);

  const setEmotion = useCallback((level: number) => {
    setState((prev) => ({ ...prev, currentEmotion: level }));
  }, []);

  const completeTask = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      completedTaskIds: prev.completedTaskIds.includes(id)
        ? prev.completedTaskIds
        : [...prev.completedTaskIds, id],
    }));
  }, []);

  const uncompleteTask = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      completedTaskIds: prev.completedTaskIds.filter((tid) => tid !== id),
    }));
  }, []);

  const resetDailyProgress = useCallback(() => {
    setState((prev) => ({ ...prev, completedTaskIds: [], todayStars: 0 }));
  }, []);

  const setNowNext = useCallback(
    (now: RoutineTask | null, next: RoutineTask | null) => {
      setState((prev) => {
        const updated = { ...prev, nowTask: now, nextTask: next };
        persist(updated);
        return updated;
      });
    },
    []
  );

  const updateGameProgress = useCallback(
    (gameId: string, stage: number, score: number) => {
      setState((prev) => {
        const current = prev.gameProgress[gameId] ?? { stage: 1, highScore: 0 };
        const next = {
          ...prev,
          gameProgress: {
            ...prev.gameProgress,
            [gameId]: {
              stage: Math.max(current.stage, stage),
              highScore: Math.max(current.highScore, score),
            },
          },
        };
        persist(next);
        return next;
      });
    },
    []
  );

  const addRoutineTask = useCallback((task: RoutineTask) => {
    setState((prev) => {
      const next = { ...prev, routineTasks: [...prev.routineTasks, task] };
      persist(next);
      return next;
    });
  }, []);

  const removeRoutineTask = useCallback((id: string) => {
    setState((prev) => {
      const next = {
        ...prev,
        routineTasks: prev.routineTasks.filter((t) => t.id !== id),
      };
      persist(next);
      return next;
    });
  }, []);

  return (
    <AppContext.Provider
      value={{
        ...state,
        setChildName,
        addStars,
        setEmotion,
        completeTask,
        uncompleteTask,
        resetDailyProgress,
        setNowNext,
        updateGameProgress,
        addRoutineTask,
        removeRoutineTask,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
