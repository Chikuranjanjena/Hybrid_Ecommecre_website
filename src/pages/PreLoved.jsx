import React from 'react';
import { FaStar, FaUserCircle, FaPlus } from 'react-icons/fa';

// Importing the images you added
import ImageBag from '../assets/PreLovedPhoto/bag.jpeg';
import ImageBicycle from '../assets/PreLovedPhoto/bycycle.jpeg';
import ImageHeadphone from '../assets/PreLovedPhoto/headphone.jpeg';
import ImageIphone from '../assets/PreLovedPhoto/iphone16promax.jpeg';
import ImageShoes1 from '../assets/PreLovedPhoto/shoes.jpeg';
import ImageShoes2 from '../assets/PreLovedPhoto/shoes2.jpeg';
import ImageSofa from '../assets/PreLovedPhoto/sofa.jpeg';
import ImageWatch from '../assets/PreLovedPhoto/watch.jpeg';

// Product data matching your images
const preLovedProducts = [
    { id: 1, src: ImageIphone, title: 'Used iPhone 14 Pro', description: 'Great condition, 256GB, Deep Purple color.', price: 65000, originalPrice: 90000, condition: 'Used - Like New', seller: 'Aarav M.', location: 'Mumbai, MH', rating: 4.9 },
    { id: 2, src: ImageHeadphone, title: 'Sony WH-1000XM4 Headphones', description: 'Noise-cancelling, 1 year old, with case.', price: 12500, originalPrice: 22000, condition: 'Used - Good', seller: 'Diya S.', location: 'Bengaluru, KA', rating: 4.8 },
    { id: 3, src: ImageBicycle, title: 'Mountain Bike', description: '21-speed gear cycle, suitable for trails.', price: 7000, originalPrice: 15000, condition: 'Used - Fair', seller: 'Vikram P.', location: 'Pune, MH', rating: 4.5 },
    { id: 4, src: ImageWatch, title: 'Fossil Analog Watch', description: 'Classic leather strap, minor wear.', price: 3500, originalPrice: 8000, condition: 'Used - Good', seller: 'Ishaan R.', location: 'Delhi, DL', rating: 4.7 },
    { id: 5, src: ImageShoes1, title: 'Nike Air Jordan 1', description: 'Size 9, rarely used, original box.', price: 8000, originalPrice: 16000, condition: 'Used - Like New', seller: 'Siya K.', location: 'Hyderabad, TS', rating: 4.9 },
    { id: 6, src: ImageBag, title: 'Leather Handbag', description: 'Stylish tan leather bag for women.', price: 1800, originalPrice: 4000, condition: 'Used - Good', seller: 'Anika C.', location: 'Kolkata, WB', rating: 4.6 },
    { id: 7, src: ImageSofa, title: 'Two-Seater Sofa', description: 'Compact and comfortable, grey fabric.', price: 9500, originalPrice: 20000, condition: 'Used - Good', seller: 'Rohan J.', location: 'Chennai, TN', rating: 4.7 },
    { id: 8, src: ImageShoes2, title: 'Adidas Running Shoes', description: 'Size 10, used for morning walks.', price: 2200, originalPrice: 5500, condition: 'Used - Fair', seller: 'Aditi N.', location: 'Ahmedabad, GJ', rating: 4.4 },
];

const PreLoved = ({ handleChatPopup, handleListItemPopup }) => {
  return (
    <div className="container py-28">
      <div className="text-center mb-10 relative">
        <h1 className="text-3xl font-bold">Pre-Loved Marketplace</h1>
        <p className="text-gray-500 mt-2">Find great deals or list your own used items.</p>
        <button 
          className="absolute top-0 right-0 bg-primary text-white py-2 px-4 rounded-full flex items-center gap-2 hover:bg-primary/90 transition"
          onClick={handleListItemPopup}
        >
          <FaPlus />
          List Your Item
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {preLovedProducts.map((product) => (
          <div 
            key={product.id} 
            className="group bg-white dark:bg-gray-800 rounded-md shadow-sm overflow-hidden transition-shadow duration-300 hover:shadow-2xl"
          >
            <div className="relative bg-gray-100 dark:bg-gray-900">
              <img 
                src={product.src} 
                alt={product.title} 
                className="w-full h-64 object-contain" 
              />
              <div className="absolute top-3 left-3 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                {product.condition}
              </div>
            </div>
            <div className="p-4 space-y-2">
              <h2 className="text-lg font-bold dark:text-white">{product.title}</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 h-10">{product.description}</p>
              <div className="flex items-baseline gap-2">
                <p className="text-xl font-bold">₹{product.price.toLocaleString()}</p>
                <p className="text-sm text-gray-500 line-through">₹{product.originalPrice.toLocaleString()}</p>
              </div>
              <div className="border-t dark:border-gray-700 pt-2 flex items-center justify-between">
                <div className='flex items-center gap-2'>
                    <FaUserCircle className="text-gray-500" />
                    <span className="text-sm font-semibold">{product.seller}</span>
                </div>
                <div className='flex items-center gap-1'>
                    <FaStar className="text-yellow-400" />
                    <span className="font-semibold text-sm">{product.rating}</span>
                </div>
              </div>
              <button 
                className="w-full mt-2 bg-secondary text-white py-2 rounded-md hover:bg-secondary/90 transition-colors"
                onClick={() => handleChatPopup(product)}
              >
                Contact Seller
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PreLoved;

