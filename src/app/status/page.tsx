"use client";

import { SHOP_ITEMS, useLabor } from "@/context/LaborContext";
import { TactileCard } from "@/components/ui/TactileCard";

export default function StatusPage() {
  const { grade, xp, nextGradeXp, coins, totalCompleted, purchasedIds } = useLabor();

  const progressPercent = grade === 1 ? 100 : Math.min(100, Math.round((xp / nextGradeXp) * 100));
  const ownedItems = SHOP_ITEMS.filter((item) => purchasedIds.includes(item.id));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display font-bold text-2xl tracking-tight">
          CHARACTER STATUS
        </h1>
        <p className="text-sm text-on-surface-variant">
          성실한 제초와 토벌로 검정 등급을 올려보세요.
        </p>
      </div>

      {/* Rank Card */}
      <TactileCard className="bg-surface-variant space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-xl bg-surface-container-lowest border-[1.5px] border-ink tactile-shadow flex items-center justify-center text-3xl">
              🐹
            </div>
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-primary text-on-primary text-xs font-bold tabular-nums-code mb-1">
                GRADE 0{grade}
              </span>
              <h2 className="text-lg font-bold">
                {grade === 1 ? "초일류 노동자" : `검정 ${grade}급 수습생`}
              </h2>
            </div>
          </div>

          <div className="text-right">
            <span className="text-xs text-on-surface-variant block">누적 경험치</span>
            <span className="font-bold text-lg tabular-nums-code">
              {xp} / {nextGradeXp} XP
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="h-3.5 w-full rounded-full bg-surface-container-lowest border-[1.5px] border-ink overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-200 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-on-surface-variant tabular-nums-code">
            <span>진행도 {progressPercent}%</span>
            <span>{grade === 1 ? "최고 등급 달성!" : `다음 등급까지 ${Math.max(0, nextGradeXp - xp)} XP`}</span>
          </div>
        </div>
      </TactileCard>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <TactileCard>
          <span className="text-xs text-on-surface-variant font-medium">보유 보수</span>
          <p className="text-2xl font-bold tabular-nums-code mt-1 text-secondary">
            🪙 {coins} C
          </p>
        </TactileCard>
        <TactileCard>
          <span className="text-xs text-on-surface-variant font-medium">완료한 노동</span>
          <p className="text-2xl font-bold tabular-nums-code mt-1 text-weeding">
            🌿 {totalCompleted} 건
          </p>
        </TactileCard>
        <TactileCard>
          <span className="text-xs text-on-surface-variant font-medium">보유 아이템</span>
          <p className="text-2xl font-bold tabular-nums-code mt-1 text-primary">
            🎒 {ownedItems.length} 개
          </p>
        </TactileCard>
      </div>

      {/* Owned Items */}
      <div className="space-y-3">
        <h2 className="font-display font-bold text-lg">OWNED REWARDS</h2>
        {ownedItems.length === 0 ? (
          <TactileCard className="text-center py-8 text-sm text-on-surface-variant">
            아직 구매한 보상이 없습니다. 보수 상점에서 코인을 사용해 보세요!
          </TactileCard>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {ownedItems.map((item) => (
              <TactileCard key={item.id} className="flex items-center gap-3">
                <span className="text-2xl">{item.emoji}</span>
                <div className="min-w-0">
                  <p className="text-sm font-bold truncate">{item.name}</p>
                  <p className="text-xs text-on-surface-variant truncate">{item.description}</p>
                </div>
              </TactileCard>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
