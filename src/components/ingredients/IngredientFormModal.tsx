import React, { useEffect, useState } from 'react';
import {
  Ingredient,
  IngredientCategory,
  IngredientUnit,
} from '../../types';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { Select } from '../ui/Select';

const CATEGORY_OPTIONS: { value: IngredientCategory; label: string }[] = [
  { value: 'Kopi & Teh', label: 'Kopi & Teh' },
  { value: 'Susu & Pemanis', label: 'Susu & Pemanis' },
  { value: 'Bubuk Minuman', label: 'Bubuk Minuman' },
  { value: 'Kemasan', label: 'Kemasan' },
  { value: 'Pelengkap', label: 'Pelengkap' },
];

const UNIT_OPTIONS: { value: IngredientUnit; label: string }[] = [
  { value: 'gram', label: 'gram' },
  { value: 'ml', label: 'ml' },
  { value: 'pcs', label: 'pcs (unit)' },
];

interface IngredientFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingIngredient: Ingredient | null;
  onSave: (payload: Omit<Ingredient, 'id'>) => void;
}

export function IngredientFormModal({
  isOpen,
  onClose,
  editingIngredient,
  onSave,
}: IngredientFormModalProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<IngredientCategory>('Kopi & Teh');
  const [unit, setUnit] = useState<IngredientUnit>('gram');
  const [packageSize, setPackageSize] = useState('1000');
  const [packageLabel, setPackageLabel] = useState('1 kg');
  const [currentPrice, setCurrentPrice] = useState('');
  const [previousPrice, setPreviousPrice] = useState('');
  const [supplier, setSupplier] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    if (editingIngredient) {
      setName(editingIngredient.name);
      setCategory(editingIngredient.category);
      setUnit(editingIngredient.unit);
      setPackageSize(String(editingIngredient.packageSize));
      setPackageLabel(editingIngredient.packageLabel);
      setCurrentPrice(String(editingIngredient.currentPrice));
      setPreviousPrice(String(editingIngredient.previousPrice));
      setSupplier(editingIngredient.supplier || '');
    } else {
      setName('');
      setCategory('Kopi & Teh');
      setUnit('gram');
      setPackageSize('1000');
      setPackageLabel('1 kg');
      setCurrentPrice('');
      setPreviousPrice('');
      setSupplier('');
    }
  }, [isOpen, editingIngredient]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedSize = Number(packageSize);
    const parsedCurrent = Number(currentPrice);
    const parsedPrevious =
      previousPrice.trim() === '' ? parsedCurrent : Number(previousPrice);

    if (!name.trim()) {
      setError('Nama bahan baku wajib diisi.');
      return;
    }
    if (!Number.isFinite(parsedSize) || parsedSize <= 0) {
      setError('Ukuran kemasan harus lebih besar dari 0.');
      return;
    }
    if (!Number.isFinite(parsedCurrent) || parsedCurrent < 0) {
      setError('Harga beli saat ini tidak valid.');
      return;
    }
    if (!Number.isFinite(parsedPrevious) || parsedPrevious < 0) {
      setError('Harga beli sebelumnya tidak valid.');
      return;
    }

    onSave({
      name: name.trim(),
      category,
      unit,
      packageSize: parsedSize,
      packageLabel: packageLabel.trim() || `${parsedSize} ${unit}`,
      currentPrice: parsedCurrent,
      previousPrice: parsedPrevious,
      lastUpdated: new Date().toISOString().slice(0, 10),
      supplier: supplier.trim() || undefined,
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingIngredient ? 'Ubah Bahan Baku' : 'Tambah Bahan Baku Baru'}
      subtitle="Perubahan harga akan otomatis memperbarui perhitungan HPP resep produk."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Nama Bahan Baku"
          placeholder="Contoh: Biji Kopi Arabika Gayo"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Select
            label="Kategori"
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as IngredientCategory)
            }
            options={CATEGORY_OPTIONS}
          />
          <Select
            label="Satuan Takaran Resep"
            value={unit}
            onChange={(e) => setUnit(e.target.value as IngredientUnit)}
            options={UNIT_OPTIONS}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label={`Isi per Kemasan (${unit})`}
            type="number"
            min={1}
            value={packageSize}
            onChange={(e) => setPackageSize(e.target.value)}
            helperText="Jumlah unit dalam 1 kali pembelian"
            required
          />
          <Input
            label="Label Kemasan"
            placeholder="Contoh: 1 kg / 1 liter / 50 pcs"
            value={packageLabel}
            onChange={(e) => setPackageLabel(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Harga Beli Saat Ini (Rp)"
            type="number"
            min={0}
            step={100}
            placeholder="185000"
            value={currentPrice}
            onChange={(e) => setCurrentPrice(e.target.value)}
            required
          />
          <Input
            label="Harga Beli Sebelumnya (Rp)"
            type="number"
            min={0}
            step={100}
            placeholder="Kosongkan jika sama"
            value={previousPrice}
            onChange={(e) => setPreviousPrice(e.target.value)}
          />
        </div>

        <Input
          label="Nama Pemasok (Opsional)"
          placeholder="Contoh: Roastery Nusantara"
          value={supplier}
          onChange={(e) => setSupplier(e.target.value)}
        />

        {error && (
          <p className="rounded-lg bg-[#FEF2F2] px-3 py-2 text-xs text-[#DC2626]">
            {error}
          </p>
        )}

        <div className="flex items-center justify-end gap-3 border-t border-[#E7EBE5] pt-4">
          <Button variant="secondary" onClick={onClose}>
            Batal
          </Button>
          <Button type="submit">
            {editingIngredient ? 'Simpan Perubahan' : 'Simpan Bahan'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
