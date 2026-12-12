import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  TrendingDown,
} from 'lucide-react';
import { AppPage, BusinessInsightItem } from '../../types';

interface BusinessInsightsPreviewProps {
  insights: BusinessInsightItem[];
  onNavigate: (page: AppPage) => void;
}

const ACTION_LABELS: Record<AppPage, string> = {
  dashboard: 'Lihat Ringkasan',
  ingredients: 'Periksa Bahan Baku',
  products: 'Tinjau Resep',
  analytics: 'Buka Analisis',
  simulator: 'Simulasikan Dampak',
};

export function BusinessInsightsPreview({
  insights,
  onNavigate,
}: BusinessInsightsPreviewProps) {
  return (
    <section className="rounded-xl border border-[#E4E7E2] bg-white">
      <div className="border-b border-[#ECEFEA] px-5 py-4">
        <h2 className="text-base font-semibold text-[#18201B]">
          Insight Bisnis
        </h2>
        <p className="mt-0.5 text-xs text-[#616E65]">
          Ringkasan dampak perubahan harga bahan baku terhadap margin produk (berdasarkan data simulasi)
        </p>
      </div>

      <div className="divide-y divide-[#ECEFEA]">
        {insights.map((insight) => {
          const isNegative = insight.severity === 'negative';
          const isWarning = insight.severity === 'warning';

          return (
            <div
              key={insight.id}
              className="flex flex-col justify-between gap-4 px-5 py-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                    isNegative
                      ? 'bg-[#FEF2F2] text-[#DC2626]'
                      : isWarning
                        ? 'bg-[#FFFBEB] text-[#D97706]'
                        : 'bg-[#ECFDF5] text-[#15803D]'
                  }`}
                >
                  {isNegative ? (
                    <TrendingDown className="h-4 w-4" />
                  ) : isWarning ? (
                    <AlertTriangle className="h-4 w-4" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4" />
                  )}
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <h3 className="text-sm font-semibold text-[#18201B]">
                      {insight.title}
                    </h3>
                    <span className="text-xs text-[#616E65]">
                      · {insight.impactLabel}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#526056]">
                    {insight.summary}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate(insight.relatedPage)}
                className="inline-flex items-center gap-1.5 self-start sm:self-center text-xs font-semibold text-[#1B4332] hover:text-[#143527] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{ACTION_LABELS[insight.relatedPage]}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
