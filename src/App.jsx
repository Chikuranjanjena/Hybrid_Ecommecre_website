import React, { useState, useEffect } from 'react';
import { Routes, Route, Outlet } from 'react-router-dom';
import AOS from "aos";
import "aos/dist/aos.css";

// Components
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Popup from './components/Popup/Popup';
import ChatPopup from './components/ChatPopup';
import ListItemPopup from './components/ListItemPopup';

// Pages
import HomePage from './pages/HomePage';
import KidsWear from './pages/KidsWear';
import MensWear from './pages/MensWear';
import Electronics from './pages/Electronics';
import WomensWear from './pages/WomensWear';
import PreLoved from './pages/PreLoved';

// The Layout component wraps every page, providing the Navbar and Footer.
// It receives the search state to pass it down to the Navbar.
const Layout = ({ handleOrderPopup, searchTerm, setSearchTerm }) => {
  return (
    <>
      <Navbar 
        handleOrderPopup={handleOrderPopup} 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
      />
      <Outlet /> {/* Page content will be rendered here */}
      <Footer />
    </>
  );
};

const App = () => {
  // State for all popups and search functionality
  const [orderProduct, setOrderProduct] = useState(null);
  const [chatInfo, setChatInfo] = useState(null);
  const [listItemPopupOpen, setListItemPopupOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Handler functions to open and close each popup
  const handleOrderPopup = (product) => setOrderProduct(product);
  const handleCloseOrderPopup = () => setOrderProduct(null);
  
  const handleChatPopup = (product) => setChatInfo(product);
  const handleCloseChatPopup = () => setChatInfo(null);
  
  const handleListItemPopup = () => setListItemPopupOpen(true);
  const handleCloseListItemPopup = () => setListItemPopupOpen(false);

  // Initialize the animation library when the app loads
  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
    });
    AOS.refresh();
  }, []);

  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white duration-200">
      <Routes>
        <Route element={<Layout handleOrderPopup={handleOrderPopup} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />}>
          {/* Pass the search term to every page that has a product list */}
          <Route path="/" element={<HomePage handleOrderPopup={handleOrderPopup} />} />
          <Route path="/kidswear" element={<KidsWear handleOrderPopup={handleOrderPopup} searchTerm={searchTerm} />} />
          <Route path="/menswear" element={<MensWear handleOrderPopup={handleOrderPopup} searchTerm={searchTerm} />} />
          <Route path="/womenswear" element={<WomensWear handleOrderPopup={handleOrderPopup} searchTerm={searchTerm} />} />
          <Route path="/electronics" element={<Electronics handleOrderPopup={handleOrderPopup} searchTerm={searchTerm} />} />
          <Route 
            path="/pre-loved" 
            element={<PreLoved handleChatPopup={handleChatPopup} handleListItemPopup={handleListItemPopup} searchTerm={searchTerm} />} 
          />
        </Route>
      </Routes>
      
      {/* All popups are rendered here, outside the routes, to appear on top of any page */}
      <Popup 
        orderedProduct={orderProduct} 
        handleClosePopup={handleCloseOrderPopup} 
      />
      <ChatPopup
        sellerInfo={chatInfo}
        handleClosePopup={handleCloseChatPopup}
      />
      <ListItemPopup
        isOpen={listItemPopupOpen}
        handleClosePopup={handleCloseListItemPopup}
      />
    </div>
  );
};

export default App;

