import React from 'react';
import { FaStar, FaRegHeart } from 'react-icons/fa';

// Image Imports
import Image1 from '../assets/KidsPhoto/boy1.jpeg';
import Image2 from '../assets/KidsPhoto/boy2.jpeg';
import Image3 from '../assets/KidsPhoto/boy3.jpeg';
import Image4 from '../assets/KidsPhoto/boy4.jpeg';
import Image5 from '../assets/KidsPhoto/boy5.jpeg';
import Image6 from '../assets/KidsPhoto/boy6.jpeg';
import Image7 from '../assets/KidsPhoto/boy7.jpeg';
import Image8 from '../assets/KidsPhoto/boy8.jpeg';

// --- UPDATED PRODUCT DATA TO MATCH IMAGES ---
const kidsProducts = [
    { id: 1, src: Image1, title: 'Spirit Graphic Tee', description: 'White & Black Co-ord Set', price: 499, originalPrice: 999, discount: '50% OFF', rating: 4.5 },
    { id: 2, src: Image2, title: 'Flame Shorts Set', description: 'Oversized Fit Cotton Tee', price: 799, originalPrice: 1499, discount: '47% OFF', rating: 4.8 },
    { id: 3, src: Image3, title: 'Adventure Co-ords', description: 'Comfortable Grey Loungewear', price: 1299, originalPrice: 2499, discount: '48% OFF', rating: 4.6 },
    { id: 4, src: Image4, title: 'Colorblock Hoodie Set', description: 'Green & White Hoodie', price: 999, originalPrice: 1999, discount: '50% OFF', rating: 4.7 },
    { id: 5, src: Image5, title: 'Beige Striped Shirt Set', description: 'Casual Co-ord with Socks', price: 699, originalPrice: 1299, discount: '46% OFF', rating: 4.4 },
    { id: 6, src: Image6, title: 'Classic Black Shirt Set', description: 'Short Sleeve Shirt & Pant Combo', price: 899, originalPrice: 1799, discount: '50% OFF', rating: 4.9 },
    { id: 7, src: Image7, title: 'Abstract Geometric Tee', description: 'Modern Black & White Design', price: 599, originalPrice: 1199, discount: '50% OFF', rating: 4.5 },
    { id: 8, src: Image8, title: 'Mono Block T-Shirt Set', description: 'Black & White Sporty Look', price: 799, originalPrice: 1599, discount: '50% OFF', rating: 4.6 },
];

const KidsWear = ({ handleOrderPopup, searchTerm }) => {
    const filteredProducts = kidsProducts.filter((product) =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="container py-28">
      <h1 className="text-3xl font-bold text-center mb-10">Kids Collection</h1>
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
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
                    <p className="text-lg font-bold">₹{product.price.toLocaleString()}</p>
                    <p className="text-sm text-gray-500 line-through">₹{product.originalPrice.toLocaleString()}</p>
                    <p className="text-sm font-semibold text-green-600">{product.discount}</p>
                </div>
                </div>
            </div>
            ))}
        </div>
        ) : (
            <div className="text-center">
                <p className="text-xl text-gray-500">No products found matching your search.</p>
            </div>
        )}
    </div>
  );
};

export default KidsWear;

