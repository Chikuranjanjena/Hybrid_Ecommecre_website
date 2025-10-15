import React, { useState } from 'react';
import { IoCloseOutline } from 'react-icons/io5';

const Popup = ({ orderedProduct, handleClosePopup }) => {
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);

  // If no product is selected, the popup doesn't show up.
  if (!orderedProduct) {
    return null;
  }

  // This function is called when the user submits the form.
  const handleOrderSubmit = (e) => {
    e.preventDefault(); // This stops the page from refreshing.
    setIsOrderPlaced(true); // This switches the view to the success message.
  };

  // This function closes the popup and resets its state for the next time.
  const closeAndReset = () => {
    handleClosePopup();
    setTimeout(() => {
      setIsOrderPlaced(false);
    }, 300); // Small delay to allow closing animation to finish.
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-md p-6 mx-4 bg-white dark:bg-gray-900 rounded-lg shadow-lg">
        {/* Header Section */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">
            {isOrderPlaced ? 'Success!' : 'Confirm Your Order'}
          </h1>
          <IoCloseOutline
            className="text-2xl cursor-pointer"
            onClick={closeAndReset}
          />
        </div>

        {/* Body Section */}
        <div className="mt-4">
          {isOrderPlaced ? (
            // --- SUCCESS MESSAGE VIEW ---
            <div className="text-center">
              <p className="text-xl">Order successfully placed!</p>
              <button
                className="mt-4 bg-primary text-white py-2 px-6 rounded-full"
                onClick={closeAndReset}
              >
                Close
              </button>
            </div>
          ) : (
            // --- PRODUCT DETAILS & FORM VIEW ---
            <>
              {/* Product Details */}
              <div className="flex items-center gap-4 mb-4">
                <img src={orderedProduct.src} alt={orderedProduct.title} className="w-24 h-24 object-cover rounded-md" />
                <div>
                  <h2 className="text-lg font-bold">{orderedProduct.title}</h2>
                  <p className="text-sm text-gray-500">{orderedProduct.description}</p>
                  <p className="text-lg font-bold text-primary mt-1">₹{orderedProduct.price}</p>
                </div>
              </div>

              {/* Order Form */}
              <form onSubmit={handleOrderSubmit}>
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full px-3 py-2 mb-4 border rounded-md dark:border-gray-700 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
                <input
                  type="text"
                  placeholder="Address"
                  className="w-full px-3 py-2 mb-4 border rounded-md dark:border-gray-700 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
                <input
                  type="tel"
                  placeholder="Mobile No."
                  className="w-full px-3 py-2 mb-4 border rounded-md dark:border-gray-700 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-primary text-white py-2 rounded-full hover:bg-primary/90 transition-colors"
                >
                  Confirm Order
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Popup;

