"use client";

import { SHOP_ITEMS, useLabor } from "@/context/LaborContext";
import { TactileCard } from "@/components/ui/TactileCard";

export default function ShopPage() {
  const { coins, purchasedIds, buyItem } = useLabor();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl tracking-tight">
            REWARD SHOP
          </h1>
          <p className="text-sm text-on-surface-variant">
            노동으로 모은 보수(코인)로 나만의 작은 선물을 교환하세요.
          </p>
        </div>

        <div className="px-4 py-2 rounded-lg bg-secondary-container text-on-secondary-container border-[1.5px] border-ink tactile-shadow text-sm font-bold tabular-nums-code">
          보유 코인: 🪙 {coins} C
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SHOP_ITEMS.map((item) => {
          const owned = purchasedIds.includes(item.id);
          const affordable = coins >= item.price;

          return (
            <TactileCard key={item.id} interactive={!owned} className="flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-start justify-between">
                  <span className="w-12 h-12 rounded-lg bg-surface-variant border-[1.5px] border-ink flex items-center justify-center text-2xl">
                    {item.emoji}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-xs font-bold tabular-nums-code border border-outline-variant">
                    {item.price} C
                  </span>
                </div>
                <div>
                  <h2 className="font-bold text-base">{item.name}</h2>
                  <p className="text-xs text-on-surface-variant mt-0.5">{item.description}</p>
                </div>
              </div>

              <button
                type="button"
                disabled={owned || !affordable}
                onClick={() => buyItem(item)}
                className={`w-full py-2 rounded-lg border-[1.5px] text-sm font-bold transition-all duration-120 ${
                  owned
                    ? "bg-weeding-container text-on-weeding-container border-weeding cursor-default"
                    : affordable
                    ? "bg-primary text-on-primary border-ink tactile-shadow hover:brightness-105 active:translate-y-0.5"
                    : "bg-surface-container-low text-outline border-outline-variant cursor-not-allowed"
                }`}
              >
                {owned ? "보유 중 ✓" : affordable ? "교환하기" : "코인이 부족해요"}
              </button>
            </TactileCard>
          );
        })}
      </div>
    </div>
  );
}
