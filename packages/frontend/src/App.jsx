import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';

import ProductList from './pages/ProductList';
import ProductForm from './pages/ProductForm';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-all duration-300">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 w-full">
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/products/add" element={<ProductForm />} />
            <Route path="/products/edit/:id" element={<ProductForm />} />
          </Routes>
        </div>
      </main>
      <footer className="w-full text-center py-6 text-gray-500 text-sm mt-auto bg-white border-t border-gray-100">
        &copy; {new Date().getFullYear()} Product Inventory System. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
