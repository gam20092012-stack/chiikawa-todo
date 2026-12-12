"use client";

import React, { useState } from "react";
import { TaskType, useLabor } from "@/context/LaborContext";
import { TactileCard } from "@/components/ui/TactileCard";

export default function DashboardPage() {
  const { tasks, addTask, toggleTask, deleteTask } = useLabor();
  const [title, setTitle] = useState("");
  const [taskType, setTaskType] = useState<TaskType>("weeding");
  const [filter, setFilter] = useState<"all" | TaskType>("all");

  const completedCount = tasks.filter((t) => t.completed).length;
  const filteredTasks = tasks.filter((t) => (filter === "all" ? true : t.type === filter));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask(title, taskType);
    setTitle("");
  };

  const partnerMessage =
    completedCount === 0
      ? "오늘도 제초부터 차근차근 시작해봐요!"
      : completedCount === tasks.length && tasks.length > 0
      ? "와! 오늘의 노동을 모두 완료했어요. 보수 상점에 가볼까요?"
      : `벌써 ${completedCount}건 완료! 코인이 차곡차곡 모이고 있어요.`;

  return (
    <div className="space-y-6">
      {/* Partner Speech Banner */}
      <TactileCard className="bg-surface-variant flex items-center gap-4">
        <div className="w-12 h-12 shrink-0 rounded-full bg-surface-container-lowest border-[1.5px] border-ink flex items-center justify-center text-2xl">
          🐹
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-xs font-bold text-primary uppercase tracking-wider font-display">
              PARTNER NOTE
            </span>
            <span className="text-xs text-on-surface-variant tabular-nums-code">
              {completedCount}/{tasks.length} DONE
            </span>
          </div>
          <p className="text-sm font-medium text-on-surface">{partnerMessage}</p>
        </div>
      </TactileCard>

      {/* Add New Task Form */}
      <TactileCard>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTaskType("weeding")}
              className={`flex-1 px-3 py-1 rounded-full text-xs font-bold border-[1.5px] transition-colors duration-120 ${
                taskType === "weeding"
                  ? "bg-weeding-container text-on-weeding-container border-weeding"
                  : "bg-surface-container-low text-on-surface-variant border-outline-variant"
              }`}
            >
              🌿 제초 (+15 C)
            </button>
            <button
              type="button"
              onClick={() => setTaskType("subjugation")}
              className={`flex-1 px-3 py-1 rounded-full text-xs font-bold border-[1.5px] transition-colors duration-120 ${
                taskType === "subjugation"
                  ? "bg-subjugation-container text-on-subjugation-container border-subjugation"
                  : "bg-surface-container-low text-on-surface-variant border-outline-variant"
              }`}
            >
              ⚔️ 토벌 (+50 C)
            </button>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="오늘 할 제초나 토벌을 입력하세요..."
              className="flex-1 px-3.5 py-2 rounded-lg bg-surface-container-lowest border-[1.5px] border-ink text-sm placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-primary text-on-primary border-[1.5px] border-ink tactile-shadow text-sm font-bold hover:brightness-105 active:translate-y-0.5 transition-all duration-120 shrink-0"
            >
              등록
            </button>
          </div>
        </form>
      </TactileCard>

      {/* Filter & Task List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h1 className="font-display font-bold text-xl tracking-tight">
            TODAY&apos;S QUESTS
          </h1>
          <div className="flex items-center gap-1.5">
            {(["all", "weeding", "subjugation"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors duration-120 ${
                  filter === f
                    ? "bg-ink text-surface-bright border-ink"
                    : "bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:border-ink"
                }`}
              >
                {f === "all" ? "전체" : f === "weeding" ? "제초" : "토벌"}
              </button>
            ))}
          </div>
        </div>

        {filteredTasks.length === 0 ? (
          <TactileCard className="text-center py-10 text-on-surface-variant text-sm">
            등록된 노동이 없습니다. 위에서 새로운 퀘스트를 추가해 보세요!
          </TactileCard>
        ) : (
          <div className="space-y-2.5">
            {filteredTasks.map((task) => (
              <div
                key={task.id}
                className={`flex items-center gap-3 p-3.5 rounded-lg border-[1.5px] border-ink transition-all duration-120 ease-out ${
                  task.completed
                    ? "bg-surface-container-low opacity-75"
                    : "bg-surface-container-lowest tactile-shadow"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleTask(task.id)}
                  aria-label={task.completed ? "완료 취소" : "완료 처리"}
                  className={`w-6 h-6 rounded-sm border-[1.5px] border-ink flex items-center justify-center shrink-0 transition-colors duration-120 ${
                    task.completed
                      ? "bg-success text-on-success"
                      : "bg-surface-container-lowest hover:bg-surface-variant"
                  }`}
                >
                  {task.completed && <span className="text-xs font-bold">✓</span>}
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        task.type === "weeding"
                          ? "bg-weeding-container text-on-weeding-container"
                          : "bg-subjugation-container text-on-subjugation-container"
                      }`}
                    >
                      {task.type === "weeding" ? "제초" : "토벌"}
                    </span>
                    <span className="text-xs font-bold text-secondary tabular-nums-code">
                      +{task.reward} C
                    </span>
                  </div>
                  <p
                    className={`text-sm font-medium truncate ${
                      task.completed ? "line-through text-outline" : "text-on-surface"
                    }`}
                  >
                    {task.title}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => deleteTask(task.id)}
                  aria-label="삭제"
                  className="text-xs text-outline hover:text-error px-2 py-1 rounded transition-colors"
                >
                  삭제
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
