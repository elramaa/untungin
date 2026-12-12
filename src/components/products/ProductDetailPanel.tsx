import { Pencil } from 'lucide-react';
import { Ingredient, ProductFinancialSummary } from '../../types';
import { getIngredientUnitCost } from '../../utils/calculations';
import {
  formatNumber,
  formatPercentage,
  formatRupiah,
} from '../../utils/formatters';
import { Button } from '../ui/Button';

interface ProductDetailPanelProps {
  summary: ProductFinancialSummary | null;
  ingredientsMap: Map<string, Ingredient>;
  onEdit: (summary: ProductFinancialSummary) => void;
}

export function ProductDetailPanel({
  summary,
  ingredientsMap,
  onEdit,
}: ProductDetailPanelProps) {
  if (!summary) {
    return (
      <div className="rounded-xl border border-[#E4E7E2] bg-white p-8 text-center text-sm text-[#616E65]">
        Pilih salah satu produk untuk melihat detail resep dan rincian biaya HPP.
      </div>
    );
  }

  const { product, hpp, profitPerUnit, marginPercent } = summary;
  const isLoss = profitPerUnit < 0;
  const isTight = !isLoss && marginPercent < 45;

  const recipeBreakdown = product.recipe
    .map((item) => {
      const ingredient = ingredientsMap.get(item.ingredientId);
      if (!ingredient) return null;
      const unitCost = getIngredientUnitCost(ingredient);
      const itemCost = unitCost * item.quantity;
      const sharePct = hpp > 0 ? (itemCost / hpp) * 100 : 0;
      return {
        ingredient,
        quantity: item.quantity,
        unitCost,
        itemCost,
        sharePct,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
    .sort((a, b) => b.itemCost - a.itemCost);

  return (
    <section className="rounded-xl border border-[#E4E7E2] bg-white">
      {/* Detail Header */}
      <div className="flex flex-col gap-3 border-b border-[#ECEFEA] px-5 py-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs text-[#616E65]">
            Detail Produk · {product.category}
          </p>
          <h3 className="mt-0.5 font-display text-lg font-bold text-[#18201B]">
            {product.name}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#526056]">
            {product.description}
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => onEdit(summary)}
        >
          <Pencil className="h-3.5 w-3.5" />
          <span>Ubah Resep</span>
        </Button>
      </div>

      {/* Unit Economics Summary Strip */}
      <div className="grid grid-cols-2 gap-4 border-b border-[#ECEFEA] bg-[#FAFBF9] px-5 py-4 sm:grid-cols-4">
        <div>
          <p className="text-xs text-[#616E65]">Harga Jual</p>
          <p className="mt-1 text-base font-semibold text-[#18201B] tabular-nums">
            {formatRupiah(product.sellingPrice)}
          </p>
        </div>
        <div>
          <p className="text-xs text-[#616E65]">Total HPP</p>
          <p className="mt-1 text-base font-semibold text-[#18201B] tabular-nums">
            {formatRupiah(hpp)}
          </p>
        </div>
        <div>
          <p className="text-xs text-[#616E65]">Laba / Unit</p>
          <p
            className={`mt-1 text-base font-semibold tabular-nums ${
              isLoss ? 'text-[#DC2626]' : 'text-[#1B4332]'
            }`}
          >
            {formatRupiah(profitPerUnit)}
          </p>
        </div>
        <div>
          <p className="text-xs text-[#616E65]">Margin Laba</p>
          <p
            className={`mt-1 text-base font-semibold tabular-nums ${
              isLoss
                ? 'text-[#DC2626]'
                : isTight
                  ? 'text-[#D97706]'
                  : 'text-[#15803D]'
            }`}
          >
            {formatPercentage(marginPercent)}
          </p>
        </div>
      </div>

      {/* Recipe Composition Breakdown */}
      <div className="px-5 py-4">
        <div className="mb-3 flex items-center justify-between">
          <h4 className="text-sm font-semibold text-[#18201B]">
            Komposisi Resep & Struktur HPP
          </h4>
          <span className="text-xs text-[#616E65] tabular-nums">
            {recipeBreakdown.length} komponen bahan
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#ECEFEA] text-xs font-medium text-[#616E65]">
                <th className="py-2.5 pr-3">Bahan Baku</th>
                <th className="px-3 py-2.5 text-right">Takaran</th>
                <th className="px-3 py-2.5 text-right">Biaya Satuan</th>
                <th className="px-3 py-2.5 text-right">Biaya Resep</th>
                <th className="py-2.5 pl-3 text-right">Porsi HPP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEFEA]">
              {recipeBreakdown.map((row) => (
                <tr key={row.ingredient.id}>
                  <td className="py-2.5 pr-3">
                    <p className="font-medium text-[#18201B]">
                      {row.ingredient.name}
                    </p>
                    <p className="text-[11px] text-[#616E65]">
                      {row.ingredient.category}
                    </p>
                  </td>
                  <td className="px-3 py-2.5 text-right text-[#435047] tabular-nums whitespace-nowrap">
                    {formatNumber(row.quantity)} {row.ingredient.unit}
                  </td>
                  <td className="px-3 py-2.5 text-right text-[#616E65] tabular-nums whitespace-nowrap">
                    {formatRupiah(row.unitCost)}/{row.ingredient.unit}
                  </td>
                  <td className="px-3 py-2.5 text-right font-medium text-[#18201B] tabular-nums whitespace-nowrap">
                    {formatRupiah(row.itemCost)}
                  </td>
                  <td className="py-2.5 pl-3 text-right whitespace-nowrap">
                    <div className="inline-flex items-center justify-end gap-2">
                      <div className="hidden sm:block h-1.5 w-16 overflow-hidden rounded-full bg-[#ECEFEA]">
                        <div
                          className="h-full bg-[#1B4332]"
                          style={{
                            width: `${Math.min(100, Math.round(row.sharePct))}%`,
                          }}
                        />
                      </div>
                      <span className="w-11 text-right text-xs font-medium text-[#435047] tabular-nums">
                        {formatPercentage(row.sharePct)}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-[#DCE1DA] font-semibold text-[#18201B]">
                <td className="pt-3 pr-3">Total HPP per Porsi</td>
                <td colSpan={2} />
                <td className="px-3 pt-3 text-right tabular-nums">
                  {formatRupiah(hpp)}
                </td>
                <td className="pt-3 pl-3 text-right tabular-nums">100,0%</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </section>
  );
}
