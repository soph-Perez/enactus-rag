import { Link } from "react-router-dom";
import enactusLogo from "../../assets/logos/logo-enactus-sait.png"
import placeholder from "../../assets/placeholder/placeholder-profile.jpg"

const Header = () => {
  return (
    <div className="w-full px-1 sm:px-4 lg:px-6">
      <div className="flex items-center justify-between h-20">
        <div>
          <Link to="/">
          <img
            className="h-12 w-auto"
            src={enactusLogo}
            alt="Enactus SAIT Logo"/>
          </Link>
        </div>
        <div className="flex items-center">
          <Link to="#">
          <img
            className="h-12 w-auto rounded-4xl"
            src={placeholder}
            alt="Profile Picture Placeholder"/>
          </Link>
          <p>User</p>
        </div>
      </div>
    </div>
  );
}

export default Header;