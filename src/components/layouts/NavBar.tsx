import { NavLink } from 'react-router-dom';

const navLinks = [
  { name: 'Home', href: '/'},
  { name: 'Data', href: '/data'},
  { name: 'Settings', href: '/settings'}, 
]

const Navbar = () => {
  console.log("navbar rendered");
  return(
    <div style={{ backgroundColor: 'lightblue'}}>
      <p>Nav Bar</p>
      {navLinks.map((link) => {
        return (
          <NavLink
            key={link.name}
            to={link.href}>
            {link.name}
          </NavLink>
        );
      })}
    </div>
  );
}

export default Navbar;