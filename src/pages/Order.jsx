import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ingredients, sizes } from '../data/ingredients';

export default function Order() {
  const navigate = useNavigate();
  const [size, setSize] = useState(sizes[1].id);
  const [selected, setSelected] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [errors, setErrors] = useState({});

  function toggleIngredient(id) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  }

  const sizePrice = sizes.find((s) => s.id === size)?.price ?? 0;
  const ingredientsPrice = selected.reduce((sum, id) => {
    const item = ingredients.find((i) => i.id === id);
    return sum + (item?.price ?? 0);
  }, 0);
  const total = (sizePrice + ingredientsPrice) * quantity;

  function validate() {
    const next = {};
    if (!name.trim()) next.name = 'İsim gerekli.';
    if (!address.trim()) next.address = 'Teslimat adresi gerekli.';
    if (quantity < 1) next.quantity = 'Adet en az 1 olmalı.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    navigate('/onay', {
      state: {
        size,
        selected,
        quantity,
        name,
        address,
        total,
      },
    });
  }

  return (
    <div className="min-h-screen bg-orange-50 py-12 px-4">
      <form onSubmit={handleSubmit} className="max-w-lg mx-auto bg-white rounded-xl shadow p-8">
        <h1 className="text-2xl font-bold text-orange-600 mb-6">Siparişini Oluştur</h1>

        <fieldset className="mb-6">
          <legend className="font-semibold text-slate-700 mb-2">Boyut</legend>
          <div className="flex gap-3">
            {sizes.map((s) => (
              <label
                key={s.id}
                className={`flex-1 text-center border rounded-md py-2 cursor-pointer text-sm ${
                  size === s.id ? 'border-orange-500 bg-orange-50 text-orange-700' : 'border-slate-200 text-slate-600'
                }`}
              >
                <input type="radio" name="size" value={s.id} checked={size === s.id} onChange={() => setSize(s.id)} className="sr-only" />
                {s.name} (₺{s.price})
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mb-6">
          <legend className="font-semibold text-slate-700 mb-2">Malzemeler</legend>
          <div className="grid grid-cols-2 gap-2">
            {ingredients.map((ing) => (
              <label key={ing.id} className="flex items-center gap-2 text-sm text-slate-600">
                <input
                  type="checkbox"
                  checked={selected.includes(ing.id)}
                  onChange={() => toggleIngredient(ing.id)}
                  className="accent-orange-500"
                />
                {ing.name} (+₺{ing.price})
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mb-6">
          <label className="font-semibold text-slate-700 block mb-2" htmlFor="quantity">Adet</label>
          <input
            id="quantity"
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="w-24 h-10 rounded-md border border-slate-300 px-3 text-sm"
          />
          {errors.quantity && <p className="text-red-500 text-xs mt-1">{errors.quantity}</p>}
        </div>

        <div className="mb-4">
          <label className="font-semibold text-slate-700 block mb-2" htmlFor="name">İsim</label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full h-10 rounded-md border border-slate-300 px-3 text-sm"
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>

        <div className="mb-6">
          <label className="font-semibold text-slate-700 block mb-2" htmlFor="address">Teslimat Adresi</label>
          <textarea
            id="address"
            rows="3"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
          />
          {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
        </div>

        <div className="flex items-center justify-between border-t pt-4">
          <span className="font-semibold text-slate-700">Toplam: ₺{total}</span>
          <button type="submit" className="px-6 py-3 rounded-md bg-orange-500 text-white font-semibold hover:bg-orange-600 transition">
            Siparişi Tamamla
          </button>
        </div>
      </form>
    </div>
  );
}
