import React from "react";
import { useCart } from "../Context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col">
      <img
        src={product.image}
        alt={product.name}
        className="h-40 object-cover rounded mb-4"
      />
      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="text-gray-500 text-sm mb-2">{product.description}</p>

      <div className="flex justify-between items-center mt-2">
        <span className="font-bold text-lg">
          ${Number(product.price || 0).toFixed(2)}
        </span>
        <button
          onClick={() => addToCart(product)}
          className="bg-blue-600 text-white px-4 py-2 rounded transition hover:bg-blue-700"
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
