import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ProductFinancialSummary } from '../../types';
import {
  formatPercentage,
  formatRupiah,
  formatRupiahCompact,
} from '../../utils/formatters';

interface ProfitabilityChartsProps {
  summaries: ProductFinancialSummary[];
}

export function ProfitabilityCharts({ summaries }: ProfitabilityChartsProps) {
  const revenueProfitData = [...summaries]
    .sort((a, b) => b.totalRevenue - a.totalRevenue)
    .map((item) => ({
      name: item.product.name,
      Pendapatan: Math.round(item.totalRevenue),
      'Laba Kotor': Math.round(item.totalGrossProfit),
      'Total HPP': Math.round(item.totalHpp),
    }));

  const marginData = [...summaries]
    .sort((a, b) => b.marginPercent - a.marginPercent)
    .map((item) => ({
      name: item.product.name,
      margin: Number(item.marginPercent.toFixed(1)),
      profitPerUnit: Math.round(item.profitPerUnit),
    }));

  return (
    <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      {/* Revenue & Estimated Gross Profit Chart */}
      <div className="rounded-xl border border-[#E4E7E2] bg-white p-5">
        <div className="mb-4">
          <h3 className="text-base font-semibold text-[#18201B]">
            Pendapatan vs Estimasi Laba Kotor
          </h3>
          <p className="mt-0.5 text-xs text-[#616E65]">
            Perbandingan omzet penjualan dan kontribusi laba kotor per produk (simulasi 30 hari)
          </p>
        </div>

        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={revenueProfitData}
              margin={{ top: 8, right: 12, left: 0, bottom: 8 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#ECEFEA"
              />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: '#526056' }}
                axisLine={{ stroke: '#DCE1DA' }}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(val) => formatRupiahCompact(Number(val))}
                tick={{ fontSize: 11, fill: '#526056' }}
                axisLine={false}
                tickLine={false}
                width={74}
              />
              <Tooltip
                formatter={(value, name) => [
                  formatRupiah(Number(value ?? 0)),
                  String(name ?? ''),
                ]}
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#DCE1DA',
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar
                dataKey="Pendapatan"
                fill="#A7C4B5"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="Laba Kotor"
                fill="#1B4332"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Contribution Margin % Comparison Chart */}
      <div className="rounded-xl border border-[#E4E7E2] bg-white p-5">
        <div className="mb-4">
          <h3 className="text-base font-semibold text-[#18201B]">
            Perbandingan Margin Kontribusi (%)
          </h3>
          <p className="mt-0.5 text-xs text-[#616E65]">
            Persentase margin per porsi untuk mengidentifikasi menu paling menguntungkan dan paling tertekan
          </p>
        </div>

        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={marginData}
              layout="vertical"
              margin={{ top: 8, right: 24, left: 12, bottom: 8 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                horizontal={false}
                stroke="#ECEFEA"
              />
              <XAxis
                type="number"
                domain={[0, 100]}
                tickFormatter={(val) => `${val}%`}
                tick={{ fontSize: 11, fill: '#526056' }}
                axisLine={{ stroke: '#DCE1DA' }}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fontSize: 12, fill: '#18201B' }}
                axisLine={false}
                tickLine={false}
                width={118}
              />
              <Tooltip
                formatter={(value) => [
                  formatPercentage(Number(value ?? 0)),
                  'Margin Kontribusi',
                ]}
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#DCE1DA',
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="margin" radius={[0, 4, 4, 0]} barSize={26}>
                {marginData.map((entry) => {
                  const color =
                    entry.margin < 0
                      ? '#DC2626'
                      : entry.margin < 45
                        ? '#D97706'
                        : '#1B4332';
                  return <Cell key={entry.name} fill={color} />;
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
