import { Ingredient, IngredientPriceHistory } from '../../types';
import { formatDateId, formatRupiah } from '../../utils/formatters';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

interface IngredientHistoryModalProps {
  ingredient: Ingredient | null;
  history: IngredientPriceHistory[];
  onClose: () => void;
}

export function IngredientHistoryModal({
  ingredient,
  history,
  onClose,
}: IngredientHistoryModalProps) {
  const entries = ingredient
    ? [...history]
        .filter((h) => h.ingredientId === ingredient.id)
        .sort((a, b) => b.date.localeCompare(a.date))
    : [];

  return (
    <Modal
      isOpen={Boolean(ingredient)}
      onClose={onClose}
      title={ingredient ? `Riwayat Harga — ${ingredient.name}` : 'Riwayat Harga'}
      subtitle={
        ingredient
          ? `Satuan pembelian per ${ingredient.packageLabel} · Pemasok: ${ingredient.supplier || 'Belum tercatat'}`
          : undefined
      }
    >
      {entries.length === 0 ? (
        <p className="py-6 text-center text-sm text-[#616E65]">
          Belum ada catatan perubahan harga historis untuk bahan ini.
        </p>
      ) : (
        <div className="divide-y divide-[#ECEFEA] border-y border-[#ECEFEA]">
          {entries.map((entry) => (
            <div
              key={entry.id}
              className="flex items-center justify-between gap-4 py-3"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-[#18201B]">
                  {formatDateId(entry.date)}
                </p>
                <p className="text-xs text-[#616E65]">{entry.note}</p>
              </div>
              <span className="font-semibold text-sm text-[#18201B] tabular-nums whitespace-nowrap">
                {formatRupiah(entry.price)}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="mt-5 flex justify-end">
        <Button variant="secondary" onClick={onClose}>
          Tutup
        </Button>
      </div>
    </Modal>
  );
}
