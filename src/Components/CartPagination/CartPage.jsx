import React from "react";

const CartPage = ({ showCart, setShowCart }) => {
  if (!showCart) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      
      <div className="bg-white w-[500px] min-h-[400px] rounded-xl shadow-xl p-5 relative">
        
        {/* Close Button */}
        <button
          onClick={() => setShowCart(false)}
          className="absolute top-3 right-4 text-2xl font-bold cursor-pointer hover:text-red-500"
        >
          ✖
        </button>

        {/* Header */}
        <h1 className="text-3xl font-bold text-center border-b pb-3">
          🛒 My Cart
        </h1>

        {/* Cart Items Area */}
        <div className="mt-5 flex flex-col gap-3">
          <p className="text-gray-500 text-center">
            No items added yet
          </p>
        </div>

        {/* Footer */}
        <div className="absolute bottom-5 left-0 w-full px-5">
          <button className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600">
            Checkout
          </button>
        </div>

      </div>
    </div>
  );
};

export default CartPage;