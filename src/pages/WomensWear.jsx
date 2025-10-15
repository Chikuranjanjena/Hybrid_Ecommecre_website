import React from 'react';
import { FaStar, FaRegHeart } from 'react-icons/fa';

// Image Imports
import Image1 from '../assets/WomensPhoto/women1.jpeg';
import Image2 from '../assets/WomensPhoto/women2.jpeg';
import Image3 from '../assets/WomensPhoto/women3.jpeg';
import Image4 from '../assets/WomensPhoto/women4.jpeg';
import Image5 from '../assets/WomensPhoto/women5.jpeg';
import Image6 from '../assets/WomensPhoto/women6.jpeg';
import Image7 from '../assets/WomensPhoto/women7.jpeg';
import Image8 from '../assets/WomensPhoto/women8.jpeg';

// --- UPDATED PRODUCT DATA TO MATCH IMAGES ---
const womensProducts = [
    { id: 1, src: Image1, title: 'Green Sundress & Cardigan Set', description: 'Lightweight A-Line Dress with Knit Cardigan', price: 1499, originalPrice: 2999, discount: '50% OFF', rating: 4.8 },
    { id: 2, src: Image2, title: 'Satin Blouse Layering Set', description: 'Elegant Red Top with White Blouse', price: 999, originalPrice: 1999, discount: '50% OFF', rating: 4.7 },
    { id: 3, src: Image3, title: 'Yellow Floral Dress Set', description: 'Full-Length Evening Wear with Cardigan', price: 3999, originalPrice: 7999, discount: '50% OFF', rating: 4.9 },
    { id: 4, src: Image4, title: 'Autumn Academia Outfit', description: 'Brown Trench Coat & Plaid Skirt', price: 1799, originalPrice: 3499, discount: '49% OFF', rating: 4.6 },
    { id: 5, src: Image5, title: 'Classic Trench Coat Set', description: 'Beige Trench with Red Turtleneck', price: 2599, originalPrice: 5999, discount: '57% OFF', rating: 4.8 },
    { id: 6, src: Image6, title: 'Monochrome Beige Outfit', description: 'Beige Trench & White Turtleneck', price: 4999, originalPrice: 9999, discount: '50% OFF', rating: 4.7 },
    { id: 7, src: Image7, title: 'Blue Puff Sleeve Blouse', description: 'Casual Everyday Style', price: 699, originalPrice: 1299, discount: '46% OFF', rating: 4.5 },
    { id: 8, src: Image8, title: 'LA Graphic Sweatshirt Set', description: 'Oversized Sweatshirt with Grey Jeans', price: 2899, originalPrice: 5999, discount: '52% OFF', rating: 4.6 },
];

const WomensWear = ({ handleOrderPopup }) => {
  return (
    <div className="container py-28">
      <h1 className="text-3xl font-bold text-center mb-10">Women's Collection</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {womensProducts.map((product) => (
          <div 
            key={product.id} 
            className="group bg-white dark:bg-gray-800 rounded-md shadow-sm overflow-hidden transition-shadow duration-300 hover:shadow-2xl"
          >
            <div className="relative">
              <img 
                src={product.src} 
                alt={product.title} 
                className="w-full h-72 object-cover object-top" 
              />
              <div className="absolute bottom-3 left-3 bg-white/90 dark:bg-gray-900/80 px-2 py-1 rounded-md flex items-center gap-1">
                <FaStar className="text-yellow-400" />
                <span className="font-semibold text-sm">{product.rating}</span>
              </div>
              <button className="absolute top-3 right-3 bg-white/90 dark:bg-gray-900/80 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <FaRegHeart className="text-gray-600 dark:text-gray-300"/>
              </button>
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button 
                  className="bg-primary text-white py-2 px-6 rounded-full transform hover:scale-110 transition-transform duration-300"
                  onClick={() => handleOrderPopup(product)}
                >
                  Order Now
                </button>
              </div>
            </div>
            <div className="p-4 space-y-1">
              <h2 className="text-lg font-bold dark:text-white">{product.title}</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">{product.description}</p>
              <div className="flex items-baseline gap-2">
                <p className="text-lg font-bold">₹{product.price}</p>
                <p className="text-sm text-gray-500 line-through">₹{product.originalPrice}</p>
                <p className="text-sm font-semibold text-green-600">{product.discount}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WomensWear;

