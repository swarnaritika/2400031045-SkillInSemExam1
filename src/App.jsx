import React, { useState } from 'react';
import { products } from './data/products';
import ProductModal from './components/ProductModal';
import './App.css';

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">
      
      {/* Centered Header with bright color */}
      <header className="text-center mb-12 max-w-4xl mx-auto">
        <h1 className="text-5xl font-extrabold text-sky-700">KL University Online Store</h1>
        <p className="text-gray-600 mt-2 text-lg">Click any product card for full, detailed information.</p>
      </header>
      
      {/* Centered Grid Container */}
      <div className="product-grid max-w-6xl mx-auto">
        {products.map((product) => (
          <div 
            key={product.id} 
            className="product-card bg-white p-6 rounded-xl shadow-xl border-t-4 border-sky-400 hover:shadow-2xl transition duration-300 transform hover:scale-[1.01] cursor-pointer"
            onClick={() => handleProductClick(product)}
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-2">{product.name}</h3>
            <p className="text-xl font-semibold text-red-600 mb-2">₹{product.price}</p>
            <p className="text-sm text-gray-500">{product.shortDescription}</p>
            {/* Bright colored button */}
            <button className="mt-4 w-full py-2 bg-sky-500 text-white font-medium rounded-lg shadow-md hover:bg-sky-600 transition">
              View Full Details
            </button>
          </div>
        ))}
      </div>

      <ProductModal 
        product={selectedProduct} 
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;