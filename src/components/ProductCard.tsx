import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Eye } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        size={12}
        className={`${
          index < Math.floor(rating) ? 'fill-gold text-gold' : 'text-gray-400'
        }`}
      />
    ));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      className="group bg-gray-900 rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300"
    >
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
          <Link
            to={`/product/${product.id}`}
            className="opacity-0 group-hover:opacity-100 bg-gold text-black px-4 py-2 rounded-full font-medium flex items-center space-x-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
          >
            <Eye size={16} />
            <span>View Details</span>
          </Link>
        </div>
        {product.featured && (
          <div className="absolute top-3 left-3 bg-gold text-black px-2 py-1 rounded-full text-xs font-medium">
            Featured
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="mb-2">
          <p className="text-gold text-sm font-medium">{product.brand}</p>
          <h3 className="text-white font-semibold text-lg">{product.name}</h3>
        </div>

        <div className="flex items-center space-x-2 mb-3">
          <div className="flex space-x-1">
            {renderStars(product.rating)}
          </div>
          <span className="text-gray-400 text-sm">({product.reviews})</span>
        </div>

        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-gold text-lg font-bold">
              ${product.basePrice}
            </span>
            <span className="text-gray-400 text-sm ml-1">from</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-green-400 text-sm">In Stock</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;