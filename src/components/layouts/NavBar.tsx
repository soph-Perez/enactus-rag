import { NavLink } from 'react-router-dom';

import { Link } from "react-router-dom";
import enactusLogo from "../../assets/logos/logo-enactus-sait-white.png";
import placeholder from "../../assets/placeholder/placeholder-profile.jpg";

import homeIcon from '../../assets/icons/nav-home-white-icon.png';
import homeActiveIcon from '../../assets/icons/nav-home-black-icon.png';

import documentIcon from '../../assets/icons/nav-document-white-icon.png';
import documentActiveIcon from '../../assets/icons/nav-document-black-icon.png';

import uploadIcon from '../../assets/icons/nav-upload-white-icon.png';
import uploadActiveIcon from '../../assets/icons/nav-upload-black-icon.png';

import settingsIcon from '../../assets/icons/nav-setting-white-icon.png';
import settingsActiveIcon from '../../assets/icons/nav-setting-black-icon.png';

const navLinks = [
  { name: 'Home', href: '/', icon: homeIcon, activeIcon: homeActiveIcon},
  { name: 'Files', href: '/files', icon: documentIcon, activeIcon: documentActiveIcon},
  { name: 'Upload', href: '/upload', icon: uploadIcon, activeIcon: uploadActiveIcon},
  { name: 'Settings', href: '/settings', icon: settingsIcon, activeIcon: settingsActiveIcon}, 
]

const Navbar = () => {
  return(
    <div className='w-72 h-screen bg-[#050910] flex flex-col justify-between'>
      <div className='px-6 py-8'>
        {/* Enactus Logo */}
        <div>
          <Link to="/">
          <img
            className="h-15 w-auto"
            src={enactusLogo}
            alt="Enactus SAIT Logo"/>
          </Link>
          </div>
        {/* Navigation Links */}
        <div className='flex flex-col items-start gap-2 pt-6 text-white'>
          {navLinks.map((link) => (
            <NavLink
            key={link.name}
            to={link.href}
            end
            className={({ isActive }) =>
              `flex items-center w-full px-3 py-2 gap-3 rounded-md
              ${isActive ? 'bg-yellow-400 text-black' : 'text-white'}`
            }>
            {({ isActive }) => (
              <>
                <img
                  src={isActive ? link.activeIcon : link.icon}
                  alt={link.name}
                  className="h-5 w-5"
                />
                {link.name}
              </>
            )}
          </NavLink>
          ))}
        </div>  
      </div>
    
      {/* Bottom Profile */}
      <div className="border-t-2 border-t-gray-800">
        <div className='flex justify-center gap-4 items-center p-6'>
          <Link to="#">
          <img
            className="h-12 w-auto rounded-full"
            src={placeholder}
            alt="Profile Picture Placeholder"/>
          </Link>
          <div>
            <h4 className='text-white'>Sophia</h4>
            <p className='text-gray-400'>sophia@sait.ca</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;