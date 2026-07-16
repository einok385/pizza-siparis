import { Link, Navigate, useLocation } from 'react-router-dom';
import { ingredients, sizes } from '../data/ingredients';

export default function Confirmation() {
  const { state } = useLocation();

  if (!state) return <Navigate to="/" replace />;

  const sizeName = sizes.find((s) => s.id === state.size)?.name;
  const selectedNames = state.selected.map((id) => ingredients.find((i) => i.id === id)?.name).filter(Boolean);

  return (
    <div className="min-h-screen bg-orange-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow p-8 text-center">
        <p className="text-4xl mb-4">✅</p>
        <h1 className="text-2xl font-bold text-orange-600 mb-2">Siparişin Alındı!</h1>
        <p className="text-slate-600 mb-6">{state.name}, siparişin hazırlanıyor.</p>

        <div className="text-left text-sm text-slate-700 space-y-2 border-t border-b py-4 mb-6">
          <p><strong>Boyut:</strong> {sizeName}</p>
          <p><strong>Malzemeler:</strong> {selectedNames.length ? selectedNames.join(', ') : 'Sade'}</p>
          <p><strong>Adet:</strong> {state.quantity}</p>
          <p><strong>Adres:</strong> {state.address}</p>
          <p><strong>Toplam:</strong> ₺{state.total}</p>
        </div>

        <Link to="/" className="inline-block px-6 py-3 rounded-md bg-orange-500 text-white font-semibold hover:bg-orange-600 transition">
          Ana Sayfaya Dön
        </Link>
      </div>
    </div>
  );
}
