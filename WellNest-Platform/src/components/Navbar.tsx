import { Link } from "react-router";

const Navbar = () => {
  return (
    <nav className="w-full flex justify-center gap-5 border-b-3 p-2 mb-3">
      <Link
        to="/"
        className="text-sky-600 hover:underline text-3xl no-underline"
      >
        Home
      </Link>

      <Link
        to="/profile"
        className="text-sky-600 hover:underline text-3xl no-underline"
      >
        Profile
      </Link>
    
      <Link
        to="/cart"
        className="text-sky-600 hover:underline text-3xl no-underline"
      >
        Cart
      </Link>

      <Link
        to="/dashboard"
        className="text-sky-600 hover:underline text-3xl no-underline"
      >
        Dashboard
      </Link>
    </nav>
  );
};

export default Navbar;