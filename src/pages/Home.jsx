import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen bg-orange-50 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <h1 className="text-4xl font-extrabold text-orange-600 mb-4">🍕 Pizza Sipariş</h1>
        <p className="text-slate-600 mb-8">
          Boyutunu, malzemelerini ve adedini seç; siparişini birkaç adımda tamamla.
        </p>
        <Link
          to="/siparis"
          className="inline-block px-8 py-3 rounded-full bg-orange-500 text-white font-semibold hover:bg-orange-600 transition"
        >
          Sipariş Ver
        </Link>
      </div>
    </div>
  );
}
