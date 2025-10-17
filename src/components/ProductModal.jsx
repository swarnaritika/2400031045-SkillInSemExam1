import React from 'react';

function ProductModal({ product, onClose }) {
  if (!product) return null; 

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close-btn" onClick={onClose}>&times;</button>
        {/* Updated title color */}
        <h2 className="text-3xl font-bold mb-4 text-sky-700">{product.name}</h2>
        
        <div className="modal-details">
          <img src={product.image} alt={product.name} className="product-image-large rounded-lg shadow-lg mb-4 border-2 border-gray-200" 
               onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/150x150/999999/ffffff?text=No+Image" }}/>
          {/* Updated price color */}
          <p className="text-2xl mb-3 font-extrabold text-red-600">Price: ₹{product.price}</p>
          <p className="text-gray-700 leading-relaxed text-base">{product.extendedDescription}</p>
        </div>

      </div>
    </div>
  );
}

export default ProductModal;