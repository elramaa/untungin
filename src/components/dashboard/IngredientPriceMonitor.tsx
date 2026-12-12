import { ArrowRight, Minus, TrendingDown, TrendingUp } from 'lucide-react';
import { Ingredient } from '../../types';
import { getIngredientPriceChangePct } from '../../utils/calculations';
import { formatPercentage, formatRupiah } from '../../utils/formatters';

interface IngredientPriceMonitorProps {
  ingredients: Ingredient[];
  onViewAll: () => void;
}

export function IngredientPriceMonitor({
  ingredients,
  onViewAll,
}: IngredientPriceMonitorProps) {
  const changedIngredients = [...ingredients]
    .map((ing) => ({
      ingredient: ing,
      changePct: getIngredientPriceChangePct(ing),
    }))
    .filter((item) => item.changePct !== 0)
    .sort((a, b) => Math.abs(b.changePct) - Math.abs(a.changePct))
    .slice(0, 6);

  return (
    <section className="rounded-xl border border-[#E4E7E2] bg-white">
      <div className="flex items-center justify-between gap-4 border-b border-[#ECEFEA] px-5 py-4">
        <div>
          <h2 className="text-base font-semibold text-[#18201B]">
            Pemantauan Harga Bahan Baku
          </h2>
          <p className="mt-0.5 text-xs text-[#616E65]">
            Perubahan harga pembelian terbaru dibanding periode sebelumnya
          </p>
        </div>
        <button
          type="button"
          onClick={onViewAll}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4332] hover:text-[#143527] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Kelola Bahan</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#ECEFEA] bg-[#FAFBF9] text-xs font-medium text-[#616E65]">
              <th className="px-5 py-3">Nama Bahan</th>
              <th className="px-4 py-3 text-right">Harga Sebelumnya</th>
              <th className="px-4 py-3 text-right">Harga Saat Ini</th>
              <th className="px-4 py-3 text-right">Perubahan</th>
              <th className="px-5 py-3 text-right">Tren</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ECEFEA]">
            {changedIngredients.map(({ ingredient, changePct }) => {
              const isIncrease = changePct > 0;
              const isDecrease = changePct < 0;

              return (
                <tr
                  key={ingredient.id}
                  className="hover:bg-[#FAFBF9] transition-colors"
                >
                  <td className="px-5 py-3.5">
                    <p className="font-medium text-[#18201B]">
                      {ingredient.name}
                    </p>
                    <p className="text-xs text-[#616E65]">
                      {ingredient.category} · per {ingredient.packageLabel}
                    </p>
                  </td>
                  <td className="px-4 py-3.5 text-right text-[#616E65] tabular-nums whitespace-nowrap">
                    {formatRupiah(ingredient.previousPrice)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-medium text-[#18201B] tabular-nums whitespace-nowrap">
                    {formatRupiah(ingredient.currentPrice)}
                  </td>
                  <td
                    className={`px-4 py-3.5 text-right font-medium tabular-nums whitespace-nowrap ${
                      isIncrease
                        ? 'text-[#D97706]'
                        : isDecrease
                          ? 'text-[#15803D]'
                          : 'text-[#616E65]'
                    }`}
                  >
                    {formatPercentage(changePct, { showSign: true })}
                  </td>
                  <td className="px-5 py-3.5 text-right whitespace-nowrap">
                    <span
                      className={`inline-flex items-center justify-end gap-1 text-xs font-medium ${
                        isIncrease
                          ? 'text-[#D97706]'
                          : isDecrease
                            ? 'text-[#15803D]'
                            : 'text-[#616E65]'
                      }`}
                    >
                      {isIncrease && <TrendingUp className="h-3.5 w-3.5" />}
                      {isDecrease && <TrendingDown className="h-3.5 w-3.5" />}
                      {!isIncrease && !isDecrease && (
                        <Minus className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {isIncrease ? 'Naik' : isDecrease ? 'Turun' : 'Stabil'}
                      </span>
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
