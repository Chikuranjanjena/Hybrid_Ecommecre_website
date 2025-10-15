import React, { useState } from 'react';
import { IoCloseOutline } from 'react-icons/io5';

const ListItemPopup = ({ isOpen, handleClosePopup }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  // If the popup is not set to be open, don't render anything
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents the browser from refreshing
    // In a real application, you would send the form data to a server here.
    setIsSubmitted(true); // Switch to the success message view
  };

  // A function to close the popup and reset its state
  const closeAndReset = () => {
    handleClosePopup();
    // Use a timeout to reset the form only after the closing animation is complete
    setTimeout(() => setIsSubmitted(false), 300);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-lg p-6 mx-4 bg-white dark:bg-gray-900 rounded-lg shadow-lg">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">
            {isSubmitted ? 'Success!' : 'List Your Pre-Loved Item'}
          </h1>
          <IoCloseOutline className="text-2xl cursor-pointer" onClick={closeAndReset} />
        </div>

        {/* Body */}
        <div className="mt-4">
          {isSubmitted ? (
            // --- SUCCESS VIEW ---
            <div className='text-center'>
              <p className='text-xl'>Your item has been listed successfully!</p>
              <button onClick={closeAndReset} className='mt-4 bg-primary text-white py-2 px-6 rounded-full'>
                Close
              </button>
            </div>
          ) : (
            // --- FORM VIEW ---
            <form onSubmit={handleSubmit} className="space-y-4">
              <input 
                type="text" 
                placeholder="Item Name (e.g., Used iPhone 12)" 
                required 
                className="w-full px-3 py-2 border rounded-md dark:border-gray-700 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary" 
              />
              <textarea 
                placeholder="Description (e.g., Good condition, minor scratches)" 
                required 
                rows="3" 
                className="w-full px-3 py-2 border rounded-md dark:border-gray-700 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary"
              ></textarea>
              <input 
                type="number" 
                placeholder="Asking Price (₹)" 
                required 
                className="w-full px-3 py-2 border rounded-md dark:border-gray-700 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary" 
              />
              <select 
                required 
                className="w-full px-3 py-2 border rounded-md dark:border-gray-700 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Select Condition</option>
                <option value="like-new">Used - Like New</option>
                <option value="good">Used - Good</option>
                <option value="fair">Used - Fair</option>
              </select>
               <div className='pt-2'>
                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Upload Photo</label>
                 <input 
                    type="file"
                    className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/20 file:text-primary hover:file:bg-primary/30"
                 />
               </div>
              <button 
                type="submit" 
                className="w-full bg-primary text-white py-2 rounded-full hover:bg-primary/90 transition-colors"
              >
                List My Item
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ListItemPopup;

