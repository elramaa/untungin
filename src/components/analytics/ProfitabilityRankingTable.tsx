import { useState } from 'react';
import { ProductFinancialSummary } from '../../types';
import {
  formatNumber,
  formatPercentage,
  formatRupiah,
} from '../../utils/formatters';

type SortKey = 'totalGrossProfit' | 'marginPercent' | 'profitPerUnit';

interface ProfitabilityRankingTableProps {
  summaries: ProductFinancialSummary[];
  totalGrossProfit: number;
}

export function ProfitabilityRankingTable({
  summaries,
  totalGrossProfit,
}: ProfitabilityRankingTableProps) {
  const [sortBy, setSortBy] = useState<SortKey>('totalGrossProfit');

  const ranked = [...summaries].sort((a, b) => b[sortBy] - a[sortBy]);
  const lowestTwo = [...summaries]
    .sort((a, b) => a.marginPercent - b.marginPercent)
    .slice(0, 2);
  const highestContributionTwo = [...summaries]
    .sort((a, b) => b.totalGrossProfit - a.totalGrossProfit)
    .slice(0, 2);

  return (
    <div className="space-y-6">
      {/* Main Ranking Table */}
      <section className="rounded-xl border border-[#E4E7E2] bg-white overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-[#ECEFEA] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-semibold text-[#18201B]">
              Peringkat Profitabilitas Produk
            </h3>
            <p className="mt-0.5 text-xs text-[#616E65]">
              Urutkan berdasarkan total kontribusi laba, persentase margin, atau laba per porsi
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#E4E7E2] bg-[#FAFBF9] p-1"
            role="tablist"
            aria-label="Urutkan peringkat produk"
          >
            <button
              type="button"
              role="tab"
              aria-selected={sortBy === 'totalGrossProfit'}
              onClick={() => setSortBy('totalGrossProfit')}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                sortBy === 'totalGrossProfit'
                  ? 'bg-[#1B4332] text-white'
                  : 'text-[#526056] hover:text-[#18201B]'
              }`}
            >
              Total Laba
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={sortBy === 'marginPercent'}
              onClick={() => setSortBy('marginPercent')}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                sortBy === 'marginPercent'
                  ? 'bg-[#1B4332] text-white'
                  : 'text-[#526056] hover:text-[#18201B]'
              }`}
            >
              Margin (%)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={sortBy === 'profitPerUnit'}
              onClick={() => setSortBy('profitPerUnit')}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                sortBy === 'profitPerUnit'
                  ? 'bg-[#1B4332] text-white'
                  : 'text-[#526056] hover:text-[#18201B]'
              }`}
            >
              Laba / Unit
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#ECEFEA] bg-[#FAFBF9] text-xs font-medium text-[#616E65]">
                <th className="px-5 py-3">Peringkat</th>
                <th className="px-4 py-3">Produk</th>
                <th className="px-4 py-3 text-right">Terjual</th>
                <th className="px-4 py-3 text-right">Harga Jual</th>
                <th className="px-4 py-3 text-right">HPP</th>
                <th className="px-4 py-3 text-right">Margin / Unit</th>
                <th className="px-4 py-3 text-right">Total Pendapatan</th>
                <th className="px-5 py-3 text-right">Kontribusi Laba</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEFEA]">
              {ranked.map((item, idx) => {
                const share =
                  totalGrossProfit > 0
                    ? (item.totalGrossProfit / totalGrossProfit) * 100
                    : 0;
                const isLowMargin = item.marginPercent < 45;
                const isLoss = item.marginPercent < 0;

                return (
                  <tr
                    key={item.product.id}
                    className="hover:bg-[#FAFBF9] transition-colors"
                  >
                    <td className="px-5 py-3.5 text-xs font-semibold text-[#616E65] tabular-nums">
                      #{idx + 1}
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-medium text-[#18201B]">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-[#616E65]">
                        {item.product.category}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-right text-[#435047] tabular-nums whitespace-nowrap">
                      {formatNumber(item.unitsSold)}
                    </td>
                    <td className="px-4 py-3.5 text-right text-[#18201B] tabular-nums whitespace-nowrap">
                      {formatRupiah(item.product.sellingPrice)}
                    </td>
                    <td className="px-4 py-3.5 text-right text-[#616E65] tabular-nums whitespace-nowrap">
                      {formatRupiah(item.hpp)}
                    </td>
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      <span
                        className={`font-semibold tabular-nums ${
                          isLoss
                            ? 'text-[#DC2626]'
                            : isLowMargin
                              ? 'text-[#D97706]'
                              : 'text-[#15803D]'
                        }`}
                      >
                        {formatPercentage(item.marginPercent)}
                      </span>
                      <span className="block text-xs text-[#616E65] tabular-nums">
                        {formatRupiah(item.profitPerUnit)}/cup
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right text-[#18201B] tabular-nums whitespace-nowrap">
                      {formatRupiah(item.totalRevenue)}
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <span className="font-semibold text-[#1B4332] tabular-nums">
                        {formatRupiah(item.totalGrossProfit)}
                      </span>
                      <span className="block text-xs text-[#616E65] tabular-nums">
                        {formatPercentage(share)} porsi laba
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Side-by-side Focus Tables: Lowest Margins & Highest Contribution */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-[#E4E7E2] bg-white p-5">
          <h3 className="text-sm font-semibold text-[#18201B]">
            Produk dengan Margin Laba Terendah
          </h3>
          <p className="mt-0.5 text-xs text-[#616E65]">
            Menu yang paling sensitif terhadap kenaikan harga bahan baku
          </p>
          <div className="mt-4 divide-y divide-[#ECEFEA] border-t border-[#ECEFEA]">
            {lowestTwo.map((item) => (
              <div
                key={item.product.id}
                className="flex items-center justify-between gap-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium text-[#18201B]">
                    {item.product.name}
                  </p>
                  <p className="text-xs text-[#616E65] tabular-nums">
                    HPP {formatRupiah(item.hpp)} · Harga{' '}
                    {formatRupiah(item.product.sellingPrice)}
                  </p>
                </div>
                <div className="text-right">
                  <p
                    className={`text-sm font-bold tabular-nums ${
                      item.marginPercent < 0
                        ? 'text-[#DC2626]'
                        : 'text-[#D97706]'
                    }`}
                  >
                    {formatPercentage(item.marginPercent)}
                  </p>
                  <p className="text-xs text-[#616E65] tabular-nums">
                    {formatRupiah(item.profitPerUnit)} / unit
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#E4E7E2] bg-white p-5">
          <h3 className="text-sm font-semibold text-[#18201B]">
            Produk dengan Margin Kontribusi Tertinggi
          </h3>
          <p className="mt-0.5 text-xs text-[#616E65]">
            Penopang utama arus kas dan keuntungan kotor kedai
          </p>
          <div className="mt-4 divide-y divide-[#ECEFEA] border-t border-[#ECEFEA]">
            {highestContributionTwo.map((item) => (
              <div
                key={item.product.id}
                className="flex items-center justify-between gap-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium text-[#18201B]">
                    {item.product.name}
                  </p>
                  <p className="text-xs text-[#616E65] tabular-nums">
                    {formatNumber(item.unitsSold)} porsi · Margin{' '}
                    {formatPercentage(item.marginPercent)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-[#1B4332] tabular-nums">
                    {formatRupiah(item.totalGrossProfit)}
                  </p>
                  <p className="text-xs text-[#616E65] tabular-nums">
                    {formatRupiah(item.profitPerUnit)} / unit
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
