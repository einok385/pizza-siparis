import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Order from './pages/Order';
import Confirmation from './pages/Confirmation';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/siparis" element={<Order />} />
      <Route path="/onay" element={<Confirmation />} />
    </Routes>
  );
}

export default App;
