import { ProductFinancialSummary } from '../../types';
import { formatPercentage, formatRupiah } from '../../utils/formatters';

export interface SimulatedProductRow {
  baseline: ProductFinancialSummary;
  simulatedSellingPrice: number;
  simulatedHpp: number;
  simulatedProfitPerUnit: number;
  simulatedMarginPercent: number;
}

interface SimulationComparisonProps {
  baselineOverview: {
    totalRevenue: number;
    totalHpp: number;
    estimatedNetProfit: number;
    averageMargin: number;
  };
  simulatedOverview: {
    totalRevenue: number;
    totalHpp: number;
    estimatedNetProfit: number;
    averageMargin: number;
  };
  productRows: SimulatedProductRow[];
  strategyTitle: string;
}

export function SimulationComparison({
  baselineOverview,
  simulatedOverview,
  productRows,
  strategyTitle,
}: SimulationComparisonProps) {
  const netProfitDiff =
    simulatedOverview.estimatedNetProfit - baselineOverview.estimatedNetProfit;
  const hppDiff = simulatedOverview.totalHpp - baselineOverview.totalHpp;
  const marginDiff =
    simulatedOverview.averageMargin - baselineOverview.averageMargin;

  return (
    <section className="space-y-5">
      {/* Side-by-Side Financial Outcome */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Baseline Panel */}
        <div className="rounded-xl border border-[#E4E7E2] bg-white p-5">
          <div className="flex items-center justify-between border-b border-[#ECEFEA] pb-3">
            <div>
              <h3 className="text-sm font-semibold text-[#18201B]">
                Kondisi Saat Ini (Baseline)
              </h3>
              <p className="text-xs text-[#616E65]">
                Menggunakan harga bahan & menu demonstrasi saat ini
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-[#616E65]">Total Pendapatan</p>
              <p className="mt-1 text-lg font-bold text-[#18201B] tabular-nums">
                {formatRupiah(baselineOverview.totalRevenue)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#616E65]">Total Biaya Bahan (HPP)</p>
              <p className="mt-1 text-lg font-bold text-[#18201B] tabular-nums">
                {formatRupiah(baselineOverview.totalHpp)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#616E65]">Estimasi Laba Bersih</p>
              <p
                className={`mt-1 text-lg font-bold tabular-nums ${
                  baselineOverview.estimatedNetProfit < 0
                    ? 'text-[#DC2626]'
                    : 'text-[#1B4332]'
                }`}
              >
                {formatRupiah(baselineOverview.estimatedNetProfit)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#616E65]">Rata-rata Margin</p>
              <p className="mt-1 text-lg font-bold text-[#18201B] tabular-nums">
                {formatPercentage(baselineOverview.averageMargin)}
              </p>
            </div>
          </div>
        </div>

        {/* Simulated Panel */}
        <div className="rounded-xl border border-[#1B4332]/30 bg-white p-5">
          <div className="flex items-center justify-between border-b border-[#ECEFEA] pb-3">
            <div>
              <h3 className="text-sm font-semibold text-[#1B4332]">
                Hasil Simulasi ({strategyTitle})
              </h3>
              <p className="text-xs text-[#616E65]">
                Proyeksi indikatif berdasarkan perubahan harga & strategi terpilih
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-[#616E65]">Proyeksi Pendapatan</p>
              <p className="mt-1 text-lg font-bold text-[#18201B] tabular-nums">
                {formatRupiah(simulatedOverview.totalRevenue)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#616E65]">Proyeksi Biaya Bahan</p>
              <p className="mt-1 text-lg font-bold text-[#18201B] tabular-nums">
                {formatRupiah(simulatedOverview.totalHpp)}
              </p>
              <p
                className={`text-xs font-medium tabular-nums ${
                  hppDiff > 0
                    ? 'text-[#D97706]'
                    : hppDiff < 0
                      ? 'text-[#15803D]'
                      : 'text-[#616E65]'
                }`}
              >
                {hppDiff === 0
                  ? 'Tidak berubah'
                  : `${hppDiff > 0 ? '+' : ''}${formatRupiah(hppDiff)} vs baseline`}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#616E65]">Proyeksi Laba Bersih</p>
              <p
                className={`mt-1 text-lg font-bold tabular-nums ${
                  simulatedOverview.estimatedNetProfit < 0
                    ? 'text-[#DC2626]'
                    : 'text-[#1B4332]'
                }`}
              >
                {formatRupiah(simulatedOverview.estimatedNetProfit)}
              </p>
              <p
                className={`text-xs font-medium tabular-nums ${
                  netProfitDiff < 0
                    ? 'text-[#DC2626]'
                    : netProfitDiff > 0
                      ? 'text-[#15803D]'
                      : 'text-[#616E65]'
                }`}
              >
                {netProfitDiff === 0
                  ? 'Sama dengan baseline'
                  : `${netProfitDiff > 0 ? '+' : ''}${formatRupiah(netProfitDiff)} vs baseline`}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#616E65]">Proyeksi Margin</p>
              <p className="mt-1 text-lg font-bold text-[#18201B] tabular-nums">
                {formatPercentage(simulatedOverview.averageMargin)}
              </p>
              <p
                className={`text-xs font-medium tabular-nums ${
                  marginDiff < 0
                    ? 'text-[#D97706]'
                    : marginDiff > 0
                      ? 'text-[#15803D]'
                      : 'text-[#616E65]'
                }`}
              >
                {formatPercentage(marginDiff, { showSign: true })} poin
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Product Impact Side-by-Side Table */}
      <div className="rounded-xl border border-[#E4E7E2] bg-white overflow-hidden">
        <div className="border-b border-[#ECEFEA] px-5 py-4">
          <h3 className="text-base font-semibold text-[#18201B]">
            Perbandingan Dampak HPP & Margin per Produk
          </h3>
          <p className="mt-0.5 text-xs text-[#616E65]">
            Bandingkan HPP awal dan HPP simulasi secara berdampingan untuk setiap menu
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#ECEFEA] bg-[#FAFBF9] text-xs font-medium text-[#616E65]">
                <th className="px-5 py-3">Produk</th>
                <th className="px-4 py-3 text-right">Harga Jual Simulasi</th>
                <th className="px-4 py-3 text-right">HPP Awal</th>
                <th className="px-4 py-3 text-right">HPP Simulasi</th>
                <th className="px-4 py-3 text-right">Selisih HPP</th>
                <th className="px-4 py-3 text-right">Margin Awal</th>
                <th className="px-5 py-3 text-right">Margin Simulasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEFEA]">
              {productRows.map((row) => {
                const hppDelta = row.simulatedHpp - row.baseline.hpp;
                const isSimLoss = row.simulatedMarginPercent < 0;
                const isSimTight =
                  !isSimLoss && row.simulatedMarginPercent < 45;

                return (
                  <tr
                    key={row.baseline.product.id}
                    className="hover:bg-[#FAFBF9] transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-[#18201B]">
                        {row.baseline.product.name}
                      </p>
                      <p className="text-xs text-[#616E65]">
                        {row.baseline.product.category}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 text-right text-[#18201B] tabular-nums whitespace-nowrap">
                      {formatRupiah(row.simulatedSellingPrice)}
                    </td>
                    <td className="px-4 py-3.5 text-right text-[#616E65] tabular-nums whitespace-nowrap">
                      {formatRupiah(row.baseline.hpp)}
                    </td>
                    <td className="px-4 py-3.5 text-right font-medium text-[#18201B] tabular-nums whitespace-nowrap">
                      {formatRupiah(row.simulatedHpp)}
                    </td>
                    <td
                      className={`px-4 py-3.5 text-right font-medium tabular-nums whitespace-nowrap ${
                        hppDelta > 1
                          ? 'text-[#D97706]'
                          : hppDelta < -1
                            ? 'text-[#15803D]'
                            : 'text-[#616E65]'
                      }`}
                    >
                      {Math.abs(hppDelta) < 1
                        ? 'Rp 0'
                        : `${hppDelta > 0 ? '+' : ''}${formatRupiah(hppDelta)}`}
                    </td>
                    <td className="px-4 py-3.5 text-right text-[#616E65] tabular-nums whitespace-nowrap">
                      {formatPercentage(row.baseline.marginPercent)}
                    </td>
                    <td
                      className={`px-5 py-3.5 text-right font-semibold tabular-nums whitespace-nowrap ${
                        isSimLoss
                          ? 'text-[#DC2626]'
                          : isSimTight
                            ? 'text-[#D97706]'
                            : 'text-[#15803D]'
                      }`}
                    >
                      {formatPercentage(row.simulatedMarginPercent)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
