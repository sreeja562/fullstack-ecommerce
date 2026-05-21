import { useContext } from 'react';

import { CartContext } from '../context/CartContext';

function ProductCard({ product }) {

  const { addToCart } = useContext(CartContext);

  return (
    <div className="border rounded-lg shadow p-4">

      <img
        src={product.image}
        alt={product.name}
        className="h-48 w-full object-cover rounded"
      />

      <h2 className="text-2xl font-bold mt-3">
        {product.name}
      </h2>

      <p className="text-gray-600">
        {product.description}
      </p>

      <p className="text-xl font-bold mt-2">
        ${product.price}
      </p>

      <button
        onClick={() => addToCart(product)}
        className="bg-black text-white px-4 py-2 mt-4 w-full rounded"
      >
        Add To Cart
      </button>

    </div>
  );
}

export default ProductCard;