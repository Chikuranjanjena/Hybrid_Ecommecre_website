import React from 'react';
import { FaStar, FaRegHeart } from 'react-icons/fa';

// Image Imports
import Image1 from '../assets/ElectronicsPhoto/pic1.jpeg';
import Image2 from '../assets/ElectronicsPhoto/pic2.jpeg';
import Image3 from '../assets/ElectronicsPhoto/pic3.jpeg';
import Image4 from '../assets/ElectronicsPhoto/pic4.jpeg';
import Image5 from '../assets/ElectronicsPhoto/pic5.jpeg';
import Image6 from '../assets/ElectronicsPhoto/pic6.jpeg';
import Image7 from '../assets/ElectronicsPhoto/pic7.jpeg';
import Image8 from '../assets/ElectronicsPhoto/pic8.jpeg';

// --- UPDATED PRODUCT DATA TO MATCH IMAGES ---
const electronicsProducts = [
    { id: 1, src: Image1, title: 'JBL Bluetooth Speaker', description: 'Portable & Waterproof Sound', price: 4999, originalPrice: 9999, discount: '50% OFF', rating: 4.8 },
    { id: 2, src: Image2, title: 'Modern Laptop', description: '15-inch, 16GB RAM, 512GB SSD', price: 65999, originalPrice: 99999, discount: '34% OFF', rating: 4.9 },
    { id: 3, src: Image3, title: 'Beats Wireless Headphones', description: 'Rose Gold, On-Ear Style', price: 8999, originalPrice: 14999, discount: '40% OFF', rating: 4.7 },
    { id: 4, src: Image4, title: 'Smart LED Bulb', description: 'Energy Efficient, Wi-Fi Enabled', price: 899, originalPrice: 1799, discount: '50% OFF', rating: 4.6 },
    { id: 5, src: Image5, title: 'Canon DSLR Camera', description: 'EOS 6D Mark II Body', price: 85000, originalPrice: 120000, discount: '29% OFF', rating: 4.8 },
    { id: 6, src: Image6, title: 'Rose Gold Smartwatch', description: 'Fitness & Health Tracking', price: 3499, originalPrice: 6999, discount: '50% OFF', rating: 4.7 },
    { id: 7, src: Image7, title: 'All-in-One Printer', description: 'Canon PIXMA, Scan & Copy', price: 4599, originalPrice: 8999, discount: '49% OFF', rating: 4.9 },
    { id: 8, src: Image8, title: 'Split Air Conditioner', description: '1.5 Ton, 5 Star Inverter AC', price: 34999, originalPrice: 49999, discount: '30% OFF', rating: 4.5 },
];


const Electronics = ({ handleOrderPopup, searchTerm }) => {
    const filteredProducts = electronicsProducts.filter((product) =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="container py-28">
      <h1 className="text-3xl font-bold text-center mb-10">Electronics Gadgets</h1>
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
                    className="w-full h-72 object-contain bg-white" 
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

export default Electronics;

