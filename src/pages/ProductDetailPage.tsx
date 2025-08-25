import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Star, ShoppingBag, Heart, Share2, Check } from 'lucide-react';
import { products, fragranceTypes, productSizes } from '../data/products';
import { useCart } from '../contexts/CartContext';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addItem } = useCart();
  
  const product = products.find(p => p.id === id);
  
  const [selectedFragranceType, setSelectedFragranceType] = useState(fragranceTypes[0]);
  const [selectedSize, setSelectedSize] = useState(productSizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [isAddedToCart, setIsAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4">Product not found</h2>
          <Link to="/shop" className="text-gold hover:underline">Return to Shop</Link>
        </div>
      </div>
    );
  }

  const calculatePrice = () => {
    return product.basePrice * selectedFragranceType.priceMultiplier * selectedSize.priceMultiplier;
  };

  const handleAddToCart = () => {
    const cartItem = {
      productId: product.id,
      product,
      fragranceType: selectedFragranceType,
      size: selectedSize,
      quantity,
      price: calculatePrice(),
    };
    
    addItem(cartItem);
    setIsAddedToCart(true);
    setTimeout(() => setIsAddedToCart(false), 2000);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        size={16}
        className={`${
          index < Math.floor(rating) ? 'fill-gold text-gold' : 'text-gray-400'
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Back Button */}
        <Link
          to="/shop"
          className="inline-flex items-center text-gray-400 hover:text-gold mb-8 transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="aspect-square bg-gray-900 rounded-lg overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            
            {/* Thumbnail images */}
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((image, index) => (
                <div key={index} className="aspect-square bg-gray-900 rounded-lg overflow-hidden cursor-pointer">
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover hover:opacity-80 transition-opacity"
                  />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Product Info */}
            <div>
              <p className="text-gold text-lg font-medium">{product.brand}</p>
              <h1 className="text-4xl font-bold text-white mb-4">{product.name}</h1>
              
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-1">
                  {renderStars(product.rating)}
                </div>
                <span className="text-gray-400">({product.reviews} reviews)</span>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-green-400 text-sm">In Stock</span>
                </div>
              </div>

              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                {product.description}
              </p>
            </div>

            {/* Price */}
            <div className="bg-gray-900 rounded-lg p-6">
              <div className="text-3xl font-bold text-gold mb-2">
                ${calculatePrice().toFixed(2)}
              </div>
              <p className="text-gray-400">
                Base price: ${product.basePrice} • {selectedFragranceType.name} • {selectedSize.size}
              </p>
            </div>

            {/* Configuration Options */}
            <div className="space-y-6">
              {/* Fragrance Type */}
              <div>
                <h3 className="text-white font-semibold mb-3">Fragrance Type</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {fragranceTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setSelectedFragranceType(type)}
                      className={`p-4 rounded-lg border-2 text-left transition-all ${
                        selectedFragranceType.id === type.id
                          ? 'border-gold bg-gold bg-opacity-10'
                          : 'border-gray-700 hover:border-gray-600'
                      }`}
                    >
                      <div className="font-medium text-white">{type.name}</div>
                      <div className="text-sm text-gray-400">{type.description}</div>
                      <div className="text-sm text-gold mt-1">
                        +${((product.basePrice * type.priceMultiplier) - product.basePrice).toFixed(2)}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Options */}
              <div>
                <h3 className="text-white font-semibold mb-3">Size</h3>
                <div className="grid grid-cols-3 gap-3">
                  {productSizes.map((size) => (
                    <button
                      key={size.id}
                      onClick={() => setSelectedSize(size)}
                      className={`p-3 rounded-lg border-2 text-center transition-all ${
                        selectedSize.id === size.id
                          ? 'border-gold bg-gold bg-opacity-10 text-gold'
                          : 'border-gray-700 hover:border-gray-600 text-white'
                      }`}
                    >
                      <div className="font-medium">{size.size}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <h3 className="text-white font-semibold mb-3">Quantity</h3>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors"
                  >
                    -
                  </button>
                  <span className="text-xl font-medium w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <button
                onClick={handleAddToCart}
                disabled={isAddedToCart}
                className={`w-full flex items-center justify-center space-x-2 py-4 rounded-lg font-semibold transition-all ${
                  isAddedToCart
                    ? 'bg-green-600 text-white'
                    : 'bg-gold text-black hover:bg-yellow-400'
                }`}
              >
                {isAddedToCart ? (
                  <>
                    <Check size={20} />
                    <span>Added to Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag size={20} />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>

              <div className="flex space-x-4">
                <button className="flex-1 flex items-center justify-center space-x-2 py-3 border border-gray-700 rounded-lg hover:border-gold hover:text-gold transition-all">
                  <Heart size={18} />
                  <span>Add to Wishlist</span>
                </button>
                <button className="flex-1 flex items-center justify-center space-x-2 py-3 border border-gray-700 rounded-lg hover:border-gold hover:text-gold transition-all">
                  <Share2 size={18} />
                  <span>Share</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Additional Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-16 bg-gray-900 rounded-lg p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-gold font-semibold text-lg mb-4">Fragrance Notes</h3>
              <div className="space-y-2 text-gray-300">
                <p><strong>Top:</strong> Bergamot, Mint, Grapefruit</p>
                <p><strong>Middle:</strong> Rose, Jasmine, Cinnamon</p>
                <p><strong>Base:</strong> Amber, Musk, Vanilla</p>
              </div>
            </div>
            
            <div>
              <h3 className="text-gold font-semibold text-lg mb-4">Product Details</h3>
              <div className="space-y-2 text-gray-300">
                <p><strong>Category:</strong> {product.category}</p>
                <p><strong>Longevity:</strong> 8-12 hours</p>
                <p><strong>Sillage:</strong> Moderate to Strong</p>
                <p><strong>Season:</strong> All seasons</p>
              </div>
            </div>
            
            <div>
              <h3 className="text-gold font-semibold text-lg mb-4">Care Instructions</h3>
              <div className="space-y-2 text-gray-300">
                <p>• Store in cool, dry place</p>
                <p>• Avoid direct sunlight</p>
                <p>• Keep bottle upright</p>
                <p>• Use within 3 years of opening</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductDetailPage;