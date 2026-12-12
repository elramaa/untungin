import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import {
  Ingredient,
  Product,
  ProductCategory,
  RecipeItem,
} from '../../types';
import { getIngredientUnitCost } from '../../utils/calculations';
import { formatPercentage, formatRupiah } from '../../utils/formatters';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { Select } from '../ui/Select';

const CATEGORY_OPTIONS: { value: ProductCategory; label: string }[] = [
  { value: 'Kopi Susu', label: 'Kopi Susu' },
  { value: 'Kopi Hitam', label: 'Kopi Hitam' },
  { value: 'Non-Kopi', label: 'Non-Kopi' },
];

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingProduct: Product | null;
  ingredients: Ingredient[];
  onSave: (payload: Omit<Product, 'id'>) => void;
}

export function ProductFormModal({
  isOpen,
  onClose,
  editingProduct,
  ingredients,
  onSave,
}: ProductFormModalProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Kopi Susu');
  const [sellingPrice, setSellingPrice] = useState('');
  const [description, setDescription] = useState('');
  const [recipe, setRecipe] = useState<RecipeItem[]>([]);
  const [error, setError] = useState('');

  const ingredientsMap = useMemo(
    () => new Map(ingredients.map((i) => [i.id, i])),
    [ingredients]
  );

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    if (editingProduct) {
      setName(editingProduct.name);
      setCategory(editingProduct.category);
      setSellingPrice(String(editingProduct.sellingPrice));
      setDescription(editingProduct.description);
      setRecipe(editingProduct.recipe.map((r) => ({ ...r })));
    } else {
      setName('');
      setCategory('Kopi Susu');
      setSellingPrice('20000');
      setDescription('');
      setRecipe(
        ingredients.length > 0
          ? [{ ingredientId: ingredients[0].id, quantity: 18 }]
          : []
      );
    }
  }, [isOpen, editingProduct, ingredients]);

  const previewHpp = useMemo(() => {
    return recipe.reduce((sum, item) => {
      const ing = ingredientsMap.get(item.ingredientId);
      if (!ing) return sum;
      return sum + getIngredientUnitCost(ing) * item.quantity;
    }, 0);
  }, [recipe, ingredientsMap]);

  const parsedPrice = Number(sellingPrice) || 0;
  const previewProfit = parsedPrice - previewHpp;
  const previewMargin =
    parsedPrice > 0 ? (previewProfit / parsedPrice) * 100 : 0;

  const handleAddRecipeRow = () => {
    const unused = ingredients.find(
      (ing) => !recipe.some((r) => r.ingredientId === ing.id)
    );
    const target = unused || ingredients[0];
    if (!target) return;
    setRecipe((prev) => [...prev, { ingredientId: target.id, quantity: 1 }]);
  };

  const handleRemoveRecipeRow = (index: number) => {
    setRecipe((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleChangeRecipeRow = (
    index: number,
    field: 'ingredientId' | 'quantity',
    value: string
  ) => {
    setRecipe((prev) =>
      prev.map((row, idx) => {
        if (idx !== index) return row;
        if (field === 'ingredientId') {
          return { ...row, ingredientId: value };
        }
        return { ...row, quantity: Math.max(0, Number(value) || 0) };
      })
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Nama produk wajib diisi.');
      return;
    }
    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      setError('Harga jual harus lebih besar dari Rp 0.');
      return;
    }
    const validRecipe = recipe.filter((r) => r.quantity > 0);
    if (validRecipe.length === 0) {
      setError('Tambahkan minimal satu bahan baku ke dalam resep.');
      return;
    }

    onSave({
      name: name.trim(),
      category,
      sellingPrice: parsedPrice,
      description:
        description.trim() ||
        'Menu racikan standar operasional Kopi Senja.',
      recipe: validRecipe,
      isActive: true,
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingProduct ? 'Ubah Produk & Resep' : 'Tambah Produk Baru'}
      subtitle="Atur harga jual dan takaran resep untuk menghitung HPP otomatis."
      maxWidthClass="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Nama Produk"
            placeholder="Contoh: Es Kopi Pandan"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Select
            label="Kategori Menu"
            value={category}
            onChange={(e) => setCategory(e.target.value as ProductCategory)}
            options={CATEGORY_OPTIONS}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Harga Jual (Rp)"
            type="number"
            min={500}
            step={500}
            value={sellingPrice}
            onChange={(e) => setSellingPrice(e.target.value)}
            required
          />
          <Input
            label="Deskripsi Singkat"
            placeholder="Catatan rasa atau penyajian"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* Recipe Composition Editor */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#18201B]">
              Komposisi Resep per Porsi
            </span>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleAddRecipeRow}
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Tambah Bahan</span>
            </Button>
          </div>

          <div className="divide-y divide-[#ECEFEA] rounded-lg border border-[#DCE1DA]">
            {recipe.map((row, index) => {
              const ing = ingredientsMap.get(row.ingredientId);
              const cost = ing
                ? getIngredientUnitCost(ing) * row.quantity
                : 0;

              return (
                <div
                  key={`${row.ingredientId}-${index}`}
                  className="grid grid-cols-12 items-center gap-2 p-2.5"
                >
                  <div className="col-span-6 sm:col-span-6">
                    <select
                      value={row.ingredientId}
                      onChange={(e) =>
                        handleChangeRecipeRow(
                          index,
                          'ingredientId',
                          e.target.value
                        )
                      }
                      aria-label="Pilih bahan baku"
                      className="w-full rounded-md border border-[#D8DDD6] bg-white px-2.5 py-1.5 text-xs text-[#18201B] focus:border-[#1B4332] focus:outline-none min-h-[36px]"
                    >
                      {ingredients.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name} ({item.unit})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-span-3 sm:col-span-3">
                    <div className="relative">
                      <input
                        type="number"
                        min={0}
                        step="any"
                        value={row.quantity}
                        onChange={(e) =>
                          handleChangeRecipeRow(
                            index,
                            'quantity',
                            e.target.value
                          )
                        }
                        aria-label="Jumlah takaran"
                        className="w-full rounded-md border border-[#D8DDD6] bg-white px-2.5 py-1.5 pr-10 text-xs text-right text-[#18201B] tabular-nums focus:border-[#1B4332] focus:outline-none min-h-[36px]"
                      />
                      <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[11px] text-[#616E65]">
                        {ing?.unit || ''}
                      </span>
                    </div>
                  </div>

                  <div className="col-span-2 text-right text-xs font-medium text-[#18201B] tabular-nums">
                    {formatRupiah(cost)}
                  </div>

                  <div className="col-span-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleRemoveRecipeRow(index)}
                      disabled={recipe.length <= 1}
                      aria-label="Hapus bahan dari resep"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#616E65] hover:bg-[#FEF2F2] hover:text-[#DC2626] disabled:opacity-30 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live HPP & Margin Preview */}
        <div className="grid grid-cols-3 gap-3 rounded-lg border border-[#E4E7E2] bg-[#FAFBF9] p-3.5">
          <div>
            <p className="text-[11px] text-[#616E65]">Estimasi HPP</p>
            <p className="mt-0.5 text-sm font-semibold text-[#18201B] tabular-nums">
              {formatRupiah(previewHpp)}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#616E65]">Laba per Porsi</p>
            <p
              className={`mt-0.5 text-sm font-semibold tabular-nums ${
                previewProfit < 0 ? 'text-[#DC2626]' : 'text-[#1B4332]'
              }`}
            >
              {formatRupiah(previewProfit)}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#616E65]">Margin Laba</p>
            <p
              className={`mt-0.5 text-sm font-semibold tabular-nums ${
                previewMargin < 0
                  ? 'text-[#DC2626]'
                  : previewMargin < 45
                    ? 'text-[#D97706]'
                    : 'text-[#15803D]'
              }`}
            >
              {formatPercentage(previewMargin)}
            </p>
          </div>
        </div>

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
            {editingProduct ? 'Simpan Perubahan' : 'Simpan Produk'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
