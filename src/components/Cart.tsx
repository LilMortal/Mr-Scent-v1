import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { Link } from 'react-router-dom';

const Cart: React.FC = () => {
  const { state, removeItem, updateQuantity, closeCart, getTotalPrice } = useCart();

  const getItemId = (item: any) => 
    `${item.productId}-${item.fragranceType.id}-${item.size.id}`;

  return (
    <AnimatePresence>
      {state.isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-50"
            onClick={closeCart}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-black text-white z-50 shadow-xl"
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-800">
                <h2 className="text-xl font-semibold">Shopping Cart</h2>
                <button
                  onClick={closeCart}
                  className="p-2 hover:bg-gray-800 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-4">
                {state.items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <ShoppingBag size={64} className="text-gray-600 mb-4" />
                    <h3 className="text-lg font-medium text-gray-400 mb-2">Your cart is empty</h3>
                    <p className="text-gray-500 mb-6">Add some luxury fragrances to get started</p>
                    <Link
                      to="/shop"
                      onClick={closeCart}
                      className="bg-gold text-black px-6 py-2 rounded-full font-medium hover:bg-yellow-400 transition-colors"
                    >
                      Start Shopping
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {state.items.map((item) => (
                      <motion.div
                        key={getItemId(item)}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-gray-900 rounded-lg p-4"
                      >
                        <div className="flex space-x-3">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <h4 className="font-medium text-white">{item.product.name}</h4>
                            <p className="text-gold text-sm">{item.product.brand}</p>
                            <p className="text-gray-400 text-sm">
                              {item.fragranceType.name} • {item.size.size}
                            </p>
                            <div className="flex items-center justify-between mt-2">
                              <div className="flex items-center space-x-2">
                                <button
                                  onClick={() => updateQuantity(getItemId(item), item.quantity - 1)}
                                  className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors"
                                >
                                  <Minus size={14} />
                                </button>
                                <span className="text-white font-medium">{item.quantity}</span>
                                <button
                                  onClick={() => updateQuantity(getItemId(item), item.quantity + 1)}
                                  className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors"
                                >
                                  <Plus size={14} />
                                </button>
                              </div>
                              <div className="text-right">
                                <p className="text-gold font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                                <button
                                  onClick={() => removeItem(getItemId(item))}
                                  className="text-red-400 hover:text-red-300 text-sm transition-colors"
                                >
                                  Remove
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              {state.items.length > 0 && (
                <div className="border-t border-gray-800 p-4">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-medium">Total:</span>
                    <span className="text-2xl font-bold text-gold">
                      ${getTotalPrice().toFixed(2)}
                    </span>
                  </div>
                  <Link
                    to="/checkout"
                    onClick={closeCart}
                    className="w-full bg-gold text-black font-medium py-3 rounded-lg hover:bg-yellow-400 transition-colors text-center block"
                  >
                    Proceed to Checkout
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Cart;