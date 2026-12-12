import { History, Minus, Pencil, TrendingDown, TrendingUp } from 'lucide-react';
import { Ingredient } from '../../types';
import {
  getIngredientPriceChangePct,
  getIngredientUnitCost,
} from '../../utils/calculations';
import {
  formatDateId,
  formatPercentage,
  formatRupiah,
} from '../../utils/formatters';

interface IngredientTableProps {
  ingredients: Ingredient[];
  onEdit: (ingredient: Ingredient) => void;
  onViewHistory: (ingredient: Ingredient) => void;
}

export function IngredientTable({
  ingredients,
  onEdit,
  onViewHistory,
}: IngredientTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#E4E7E2] bg-white">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#ECEFEA] bg-[#FAFBF9] text-xs font-medium text-[#616E65]">
              <th className="px-5 py-3.5">Bahan Baku</th>
              <th className="px-4 py-3.5">Kategori</th>
              <th className="px-4 py-3.5">Satuan Beli</th>
              <th className="px-4 py-3.5 text-right">Harga Sebelumnya</th>
              <th className="px-4 py-3.5 text-right">Harga Saat Ini</th>
              <th className="px-4 py-3.5 text-right">Perubahan</th>
              <th className="px-4 py-3.5">Diperbarui</th>
              <th className="px-5 py-3.5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ECEFEA]">
            {ingredients.map((ingredient) => {
              const changePct = getIngredientPriceChangePct(ingredient);
              const unitCost = getIngredientUnitCost(ingredient);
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
                    <p className="text-xs text-[#616E65] tabular-nums">
                      Biaya resep: {formatRupiah(unitCost)} / {ingredient.unit}
                    </p>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[#435047] whitespace-nowrap">
                    {ingredient.category}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[#435047] whitespace-nowrap tabular-nums">
                    {ingredient.packageLabel} ({ingredient.unit})
                  </td>
                  <td className="px-4 py-3.5 text-right text-[#616E65] tabular-nums whitespace-nowrap">
                    {formatRupiah(ingredient.previousPrice)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-semibold text-[#18201B] tabular-nums whitespace-nowrap">
                    {formatRupiah(ingredient.currentPrice)}
                  </td>
                  <td className="px-4 py-3.5 text-right whitespace-nowrap">
                    <span
                      className={`inline-flex items-center justify-end gap-1 text-xs font-semibold tabular-nums ${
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
                        {changePct === 0
                          ? 'Stabil (0%)'
                          : `${isIncrease ? 'Naik' : 'Turun'} ${formatPercentage(Math.abs(changePct))}`}
                      </span>
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[#616E65] whitespace-nowrap tabular-nums">
                    {formatDateId(ingredient.lastUpdated)}
                  </td>
                  <td className="px-5 py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onViewHistory(ingredient)}
                        title="Lihat riwayat harga"
                        aria-label={`Riwayat harga ${ingredient.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#616E65] hover:bg-[#EEF2ED] hover:text-[#18201B] transition-colors cursor-pointer"
                      >
                        <History className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEdit(ingredient)}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#DCE1DA] bg-white px-2.5 py-1.5 text-xs font-medium text-[#18201B] hover:bg-[#F3F5F2] transition-colors cursor-pointer"
                      >
                        <Pencil className="h-3 w-3" />
                        <span>Ubah</span>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
