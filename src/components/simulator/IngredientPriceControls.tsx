import { RotateCcw } from 'lucide-react';
import { Ingredient } from '../../types';
import { formatPercentage, formatRupiah } from '../../utils/formatters';
import { Button } from '../ui/Button';

interface IngredientPriceControlsProps {
  ingredients: Ingredient[];
  adjustments: Record<string, number>;
  selectedIds: string[];
  onToggleIngredient: (id: string) => void;
  onChangeAdjustment: (id: string, pct: number) => void;
  onResetAll: () => void;
}

export function IngredientPriceControls({
  ingredients,
  adjustments,
  selectedIds,
  onToggleIngredient,
  onChangeAdjustment,
  onResetAll,
}: IngredientPriceControlsProps) {
  const activeIngredients = ingredients.filter((ing) =>
    selectedIds.includes(ing.id)
  );

  return (
    <section className="rounded-xl border border-[#E4E7E2] bg-white p-5 space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-[#18201B]">
            1. Pilih Bahan Baku & Simulasi Perubahan Harga
          </h2>
          <p className="mt-0.5 text-xs text-[#616E65]">
            Pilih bahan baku yang ingin diuji lalu geser slider atau masukkan persentase perubahan harga beli
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={onResetAll}>
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Simulasi</span>
        </Button>
      </div>

      {/* Ingredient Selector Checkboxes */}
      <div className="flex flex-wrap gap-2">
        {ingredients.map((ing) => {
          const isSelected = selectedIds.includes(ing.id);
          return (
            <button
              key={ing.id}
              type="button"
              onClick={() => onToggleIngredient(ing.id)}
              aria-pressed={isSelected}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSelected
                  ? 'border-[#1B4332] bg-[#EAF2ED] text-[#1B4332]'
                  : 'border-[#DCE1DA] bg-white text-[#526056] hover:bg-[#F6F7F5]'
              }`}
            >
              {ing.name}
            </button>
          );
        })}
      </div>

      {/* Price Sliders for Selected Ingredients */}
      {activeIngredients.length === 0 ? (
        <p className="rounded-lg border border-dashed border-[#D3D9D1] py-6 text-center text-xs text-[#616E65]">
          Pilih minimal satu bahan baku di atas untuk mengatur skenario perubahan harga.
        </p>
      ) : (
        <div className="divide-y divide-[#ECEFEA] border-t border-[#ECEFEA]">
          {activeIngredients.map((ing) => {
            const pct = adjustments[ing.id] ?? 0;
            const simulatedPrice = ing.currentPrice * (1 + pct / 100);

            return (
              <div
                key={ing.id}
                className="grid grid-cols-1 gap-3 py-4 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-4 min-w-0">
                  <p className="text-sm font-medium text-[#18201B] truncate">
                    {ing.name}
                  </p>
                  <p className="text-xs text-[#616E65] tabular-nums">
                    Saat ini: {formatRupiah(ing.currentPrice)} /{' '}
                    {ing.packageLabel}
                  </p>
                </div>

                <div className="md:col-span-5 flex items-center gap-3">
                  <input
                    type="range"
                    min={-30}
                    max={50}
                    step={1}
                    value={pct}
                    onChange={(e) =>
                      onChangeAdjustment(ing.id, Number(e.target.value))
                    }
                    aria-label={`Persentase perubahan harga ${ing.name}`}
                    className="h-2 w-full cursor-pointer accent-[#1B4332]"
                  />
                  <div className="relative w-24 shrink-0">
                    <input
                      type="number"
                      min={-50}
                      max={100}
                      step={1}
                      value={pct}
                      onChange={(e) =>
                        onChangeAdjustment(
                          ing.id,
                          Math.max(-50, Math.min(100, Number(e.target.value) || 0))
                        )
                      }
                      aria-label={`Input persen ${ing.name}`}
                      className="w-full rounded-md border border-[#D8DDD6] bg-white px-2.5 py-1.5 pr-6 text-right text-xs font-medium text-[#18201B] tabular-nums focus:border-[#1B4332] focus:outline-none min-h-[34px]"
                    />
                    <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-xs text-[#616E65]">
                      %
                    </span>
                  </div>
                </div>

                <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-3 text-right">
                  <span className="text-xs text-[#616E65] md:hidden">
                    Harga Simulasi:
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#18201B] tabular-nums">
                      {formatRupiah(simulatedPrice)}
                    </p>
                    <p
                      className={`text-xs font-medium tabular-nums ${
                        pct > 0
                          ? 'text-[#D97706]'
                          : pct < 0
                            ? 'text-[#15803D]'
                            : 'text-[#616E65]'
                      }`}
                    >
                      {formatPercentage(pct, { showSign: true, decimals: 0 })}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
