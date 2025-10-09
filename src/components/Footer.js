import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faTwitter, faInstagram } from '@fortawesome/free-brands-svg-icons';
import { Message, Phone } from '@mui/icons-material';
import { NavLink } from 'react-router-dom';
import logo from '../assets/img/WhatsApp_Image_2024-10-20_at_09.03.19_6578ea68-removebg-preview (1).png';
import nafrc from '../assets/img/nafrc-removebg-preview.png';

const Footer = () => {
  const [currentLogo, setCurrentLogo] = useState(logo);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLogo((prevLogo) => (prevLogo === logo ? nafrc : logo));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="w-full bg-white text-white font-Fira">
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 ">
          {/* Left Section */}
          <div className="space-y-3">
            <img
              src={currentLogo}
              alt="St. Stephen's Logo"
              className="h-10 md:h-14 transition-all duration-500 ease-in-out transform scale-110 opacity-100"
            />
            <p className="text-sm text-gray-400 leading-5">
              St. Stephen's Protestant Church of God
            </p>
            <div className="flex space-x-3">
              <a
                href="https://web.facebook.com/profile.php?id=61550690203513"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FontAwesomeIcon
                  icon={faFacebook}
                  className="text-lg text-[#ec3237] hover:text-[#c12127] cursor-pointer h-5 w-5"
                />
              </a>
              <a href="#" aria-label="Instagram">
                <FontAwesomeIcon
                  icon={faInstagram}
                  className="text-lg text-[#ec3237] hover:text-[#c12127] cursor-pointer h-5 w-5"
                />
              </a>
              <a href="#" aria-label="Twitter">
                <FontAwesomeIcon
                  icon={faTwitter}
                  className="text-lg text-[#ec3237] hover:text-[#c12127] cursor-pointer h-5 w-5"
                />
              </a>
            </div>
          </div>

          {/* Middle Section */}
          <div>
            <h2 className="font-semibold text-base mb-3 text-black">Church</h2>
            <ul className="space-y-1.5">
              <li>
                <NavLink to="/" className="text-gray-400 hover:text-[#ec3237]">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/about-us" className="text-gray-400 hover:text-[#ec3237]">
                  About Us
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact-us" className="text-gray-400 hover:text-[#ec3237]">
                  Contact Us
                </NavLink>
              </li>
              <li>
                <NavLink to="/services" className="text-gray-400 hover:text-[#ec3237]">
                  Services
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Right Section */}
          <div>
            <h2 className="font-semibold text-base mb-3 text-black">Headquarters</h2>
            <p className="text-gray-400 text-sm mb-2 leading-5">
              Nigerian Armed Forces Resettlement Centre (NAFRC), Oshodi
            </p>
            <div className="flex items-center space-x-2 text-gray-400">
              <Message className="text-[#ec3237]" fontSize="small" />
              <p className="text-sm">st.stephenprotestantchurch@gmail.com</p>
            </div>
            <div className="flex items-center space-x-2 text-gray-400 mt-1.5">
              <Phone className="text-[#ec3237]" fontSize="small" />
              <p className="text-sm">+234 901 628 2357</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="bg-black text-gray-500 text-center text-xs py-4">
        &copy; {new Date().getFullYear()} St. Stephen's Protestant Church. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
