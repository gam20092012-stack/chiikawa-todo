"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type TaskType = "weeding" | "subjugation";

export interface LaborTask {
  id: string;
  title: string;
  type: TaskType;
  reward: number;
  completed: boolean;
}

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  price: number;
  emoji: string;
  category: "snack" | "gear" | "badge";
}

interface LaborState {
  tasks: LaborTask[];
  coins: number;
  xp: number;
  purchasedIds: string[];
  totalCompleted: number;
}

interface LaborContextValue extends LaborState {
  grade: number;
  nextGradeXp: number;
  addTask: (title: string, type: TaskType) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  buyItem: (item: ShopItem) => boolean;
}

const STORAGE_KEY = "kusa-labor-state-v1";

const DEFAULT_TASKS: LaborTask[] = [
  { id: "t1", title: "아침 책상 정리 및 환기하기", type: "weeding", reward: 15, completed: true },
  { id: "t2", title: "물 500ml 마시고 스트레칭", type: "weeding", reward: 15, completed: false },
  { id: "t3", title: "핵심 업무 1시간 집중 타임", type: "subjugation", reward: 50, completed: false },
  { id: "t4", title: "밀린 메일/메시지 3건 답장하기", type: "weeding", reward: 20, completed: false },
];

export const SHOP_ITEMS: ShopItem[] = [
  { id: "s1", name: "따끈한 챠슈멘", description: "노동 후 즐기는 진한 국물 한 그릇", price: 40, emoji: "🍜", category: "snack" },
  { id: "s2", name: "꿀사과 주스", description: "달콤상큼하게 피로를 녹여주는 음료", price: 25, emoji: "🍎", category: "snack" },
  { id: "s3", name: "반짝이는 사스마타", description: "토벌 의욕이 샘솟는 전설의 무기", price: 120, emoji: "🔱", category: "gear" },
  { id: "s4", name: "포근한 파자마", description: "꿀잠을 보장하는 핑크빛 파자마", price: 90, emoji: "👚", category: "gear" },
  { id: "s5", name: "제초 명인 배지", description: "꾸준한 성실함을 증명하는 황금 배지", price: 150, emoji: "🌿", category: "badge" },
  { id: "s6", name: "토벌대 정식 완장", description: "어려운 일도 척척 해내는 용기의 증표", price: 200, emoji: "🎖️", category: "badge" },
];

const DEFAULT_STATE: LaborState = {
  tasks: DEFAULT_TASKS,
  coins: 65,
  xp: 35,
  purchasedIds: [],
  totalCompleted: 1,
};

function calculateGrade(xp: number): { grade: number; nextGradeXp: number } {
  if (xp >= 400) return { grade: 1, nextGradeXp: 400 };
  if (xp >= 250) return { grade: 2, nextGradeXp: 400 };
  if (xp >= 150) return { grade: 3, nextGradeXp: 250 };
  if (xp >= 70) return { grade: 4, nextGradeXp: 150 };
  return { grade: 5, nextGradeXp: 70 };
}

const LaborContext = createContext<LaborContextValue | null>(null);

export function LaborProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<LaborState>(() => {
    if (typeof window === "undefined") return DEFAULT_STATE;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as LaborState) : DEFAULT_STATE;
    } catch {
      return DEFAULT_STATE;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  const addTask = (title: string, type: TaskType) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    const reward = type === "subjugation" ? 50 : 15;
    const newTask: LaborTask = {
      id: `t-${Date.now()}`,
      title: trimmed,
      type,
      reward,
      completed: false,
    };
    setState((prev) => ({ ...prev, tasks: [newTask, ...prev.tasks] }));
  };

  const toggleTask = (id: string) => {
    setState((prev) => {
      const target = prev.tasks.find((t) => t.id === id);
      if (!target) return prev;
      const nextCompleted = !target.completed;
      const delta = nextCompleted ? target.reward : -target.reward;
      const xpDelta = nextCompleted ? (target.type === "subjugation" ? 30 : 15) : -(target.type === "subjugation" ? 30 : 15);
      return {
        ...prev,
        tasks: prev.tasks.map((t) => (t.id === id ? { ...t, completed: nextCompleted } : t)),
        coins: Math.max(0, prev.coins + delta),
        xp: Math.max(0, prev.xp + xpDelta),
        totalCompleted: Math.max(0, prev.totalCompleted + (nextCompleted ? 1 : -1)),
      };
    });
  };

  const deleteTask = (id: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== id),
    }));
  };

  const buyItem = (item: ShopItem): boolean => {
    if (state.coins < item.price || state.purchasedIds.includes(item.id)) {
      return false;
    }
    setState((prev) => ({
      ...prev,
      coins: prev.coins - item.price,
      purchasedIds: [...prev.purchasedIds, item.id],
    }));
    return true;
  };

  const { grade, nextGradeXp } = calculateGrade(state.xp);

  return (
    <LaborContext.Provider
      value={{
        ...state,
        grade,
        nextGradeXp,
        addTask,
        toggleTask,
        deleteTask,
        buyItem,
      }}
    >
      {children}
    </LaborContext.Provider>
  );
}

export function useLabor() {
  const ctx = useContext(LaborContext);
  if (!ctx) throw new Error("useLabor must be used within LaborProvider");
  return ctx;
}
