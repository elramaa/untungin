import { ArrowRight } from 'lucide-react';
import { ProductFinancialSummary } from '../../types';
import { formatPercentage, formatRupiah } from '../../utils/formatters';

interface ProductProfitabilityTableProps {
  summaries: ProductFinancialSummary[];
  onViewAll: () => void;
}

export function ProductProfitabilityTable({
  summaries,
  onViewAll,
}: ProductProfitabilityTableProps) {
  const sorted = [...summaries].sort(
    (a, b) => b.marginPercent - a.marginPercent
  );

  return (
    <section className="rounded-xl border border-[#E4E7E2] bg-white">
      <div className="flex items-center justify-between gap-4 border-b border-[#ECEFEA] px-5 py-4">
        <div>
          <h2 className="text-base font-semibold text-[#18201B]">
            Ringkasan Profitabilitas Produk
          </h2>
          <p className="mt-0.5 text-xs text-[#616E65]">
            Perbandingan harga jual, HPP resep, dan margin keuntungan tiap menu
          </p>
        </div>
        <button
          type="button"
          onClick={onViewAll}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4332] hover:text-[#143527] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Lihat Resep</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#ECEFEA] bg-[#FAFBF9] text-xs font-medium text-[#616E65]">
              <th className="px-5 py-3">Nama Produk</th>
              <th className="px-4 py-3 text-right">Harga Jual</th>
              <th className="px-4 py-3 text-right">HPP</th>
              <th className="px-4 py-3 text-right">Laba / Unit</th>
              <th className="px-5 py-3 text-right">Margin Laba</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ECEFEA]">
            {sorted.map((item) => {
              const isLoss = item.profitPerUnit < 0;
              const isTightMargin =
                !isLoss && item.marginPercent < 45;

              return (
                <tr
                  key={item.product.id}
                  className="hover:bg-[#FAFBF9] transition-colors"
                >
                  <td className="px-5 py-3.5">
                    <p className="font-medium text-[#18201B]">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-[#616E65]">
                      {item.product.category}
                    </p>
                  </td>
                  <td className="px-4 py-3.5 text-right text-[#18201B] tabular-nums whitespace-nowrap">
                    {formatRupiah(item.product.sellingPrice)}
                  </td>
                  <td className="px-4 py-3.5 text-right text-[#616E65] tabular-nums whitespace-nowrap">
                    {formatRupiah(item.hpp)}
                  </td>
                  <td
                    className={`px-4 py-3.5 text-right font-medium tabular-nums whitespace-nowrap ${
                      isLoss ? 'text-[#DC2626]' : 'text-[#18201B]'
                    }`}
                  >
                    {formatRupiah(item.profitPerUnit)}
                  </td>
                  <td className="px-5 py-3.5 text-right whitespace-nowrap">
                    <span
                      className={`font-semibold tabular-nums ${
                        isLoss
                          ? 'text-[#DC2626]'
                          : isTightMargin
                            ? 'text-[#D97706]'
                            : 'text-[#15803D]'
                      }`}
                    >
                      {formatPercentage(item.marginPercent)}
                    </span>
                    <span className="ml-2 text-xs text-[#616E65]">
                      {isLoss
                        ? 'Rugi'
                        : isTightMargin
                          ? 'Tipis'
                          : 'Sehat'}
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
