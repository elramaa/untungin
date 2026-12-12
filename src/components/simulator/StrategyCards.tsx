import { Check } from 'lucide-react';
import { SimulationStrategy } from '../../types';
import { formatPercentage } from '../../utils/formatters';

interface StrategyCardsProps {
  strategies: SimulationStrategy[];
  selectedStrategyId: SimulationStrategy['id'];
  onSelectStrategy: (id: SimulationStrategy['id']) => void;
}

export function StrategyCards({
  strategies,
  selectedStrategyId,
  onSelectStrategy,
}: StrategyCardsProps) {
  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-base font-semibold text-[#18201B]">
          2. Pilih Strategi Bisnis
        </h2>
        <p className="mt-0.5 text-xs text-[#616E65]">
          Bandingkan empat pendekatan umum UMKM FnB saat menghadapi fluktuasi biaya bahan baku
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {strategies.map((strategy) => {
          const isSelected = strategy.id === selectedStrategyId;

          return (
            <button
              key={strategy.id}
              type="button"
              onClick={() => onSelectStrategy(strategy.id)}
              aria-pressed={isSelected}
              className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1B4332] ${
                isSelected
                  ? 'border-[#1B4332] bg-[#F2F7F4]'
                  : 'border-[#E4E7E2] bg-white hover:bg-[#FAFBF9]'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3
                    className={`text-sm font-semibold ${
                      isSelected ? 'text-[#1B4332]' : 'text-[#18201B]'
                    }`}
                  >
                    {strategy.title}
                  </h3>
                  {isSelected && (
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1B4332] text-white">
                      <Check className="h-3 w-3" />
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs font-medium text-[#526056]">
                  {strategy.subtitle}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#616E65]">
                  {strategy.description}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 border-t border-[#ECEFEA] pt-3 text-[11px] text-[#435047] tabular-nums">
                <span>
                  Harga:{' '}
                  {formatPercentage(strategy.priceAdjustmentPct, {
                    showSign: true,
                    decimals: 0,
                  })}
                </span>
                <span>·</span>
                <span>
                  Biaya:{' '}
                  {formatPercentage(-strategy.ingredientCostSavingPct, {
                    showSign: true,
                    decimals: 0,
                  })}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
