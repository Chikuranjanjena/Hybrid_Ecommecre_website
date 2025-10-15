import React from 'react';
import { Link } from 'react-router-dom';
import { IoMdSearch } from "react-icons/io";
import { FaCaretDown, FaCartShopping } from "react-icons/fa6";
import { FiShoppingBag } from "react-icons/fi"; 
import DarkMode from "./DarkMode";

// The Menu array now includes the "Pre-Loved" link
const Menu = [
  { id: 1, name: "Home", link: "/" },
  { id: 2, name: "Womens Wear", link: "/womenswear" }, 
  { id: 3, name: "Kids Wear", link: "/kidswear" },
  { id: 4, name: "Mens Wear", link: "/menswear" },
  { id: 5, name: "Electronics", link: "/electronics" },
  { id: 6, name: "Pre-Loved", link: "/pre-loved" },
];

const DropdownLinks = [
  { id: 1, name: "Trending Products", link: "/trending-products" },
  { id: 2, name: "Best Selling", link: "/best-selling" },
  { id: 3, name: "Top Rated", link: "/top-rated" },
];

// The Navbar now accepts searchTerm and setSearchTerm as props
const Navbar = ({ handleOrderPopup, searchTerm, setSearchTerm }) => {
  return (
    <div className='shadow-md bg-white dark:bg-gray-900 dark:text-white duration-200 relative z-40'>
      {/* upper Navbar */}
      <div className='bg-primary/40 py-2'>
        <div className='container flex justify-between items-center'>
          <div>
            <Link to="/" className='font-bold text-2xl sm:text-3xl flex gap-2 items-center'>
              <FiShoppingBag size="30" />
              QuickCart
            </Link>
          </div>
          <div className='flex justify-between items-center gap-4'>
            {/* --- SEARCH BAR IS NOW FUNCTIONAL --- */}
            <div className='relative group hidden sm:block'>
              <input 
                type="text" 
                placeholder='Search' 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className='w-[200px] sm:w-[200px] group-hover:w-[300px] transition-all duration-300 rounded-full border border-gray-300 px-2 py-1 focus:outline-none focus:border-1 focus:border-primary dark:border-gray-500 dark:bg-gray-800' 
              />
              <IoMdSearch className='text-gray-500 group-hover:text-primary absolute top-1/2 -translate-y-1/2 right-3' />
            </div>
            {/* ------------------------------------ */}
            <button
              onClick={() => handleOrderPopup()}
              className='bg-gradient-to-r from-primary to-secondary transition-all duration-200 text-white py-1 px-4 rounded-full flex items-center gap-3 group'>
              <span className='group-hover:block hidden transition-all duration-200'>Order</span>
              <FaCartShopping className='text-xl text-white drop-shadow-sm cursor-pointer' />
            </button>
            <div>
              <DarkMode />
            </div>
          </div>
        </div>
      </div>
      {/* lower Navbar */}
      <div data-aos="zoom-in" className='flex justify-center'>
        <ul className='sm:flex hidden items-center gap-4'>
          {Menu.map((data) => (
            <li key={data.id}>
              <Link to={data.link} className='inline-block px-4 hover:text-primary duration-200'>
                {data.name}
              </Link>
            </li>
          ))}
          {/* ... Dropdown code ... */}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;

