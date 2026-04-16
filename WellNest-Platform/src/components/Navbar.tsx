import { Link } from "react-router";

const Navbar = () => {
  return (
    <nav className="h-[116px] w-full flex justify-between gap-5 p-2 mb-3 bg-[#059CB7] ">
      <div className="text-white items-center text-[55px] flex  p-7 justify-start  w-[600px] font-['Playfair_Display_SC'] font-bold">
        WellNest
      </div>
      
      <div className="flex gap-18 items-center">
        <Link
          to="/"
          className="text-white hover:underline text-[27px] no-underline font-['Nunito'] font-bold"
        >
          Home
        </Link>

        <Link
          to="/profile"
          className="text-white hover:underline text-[27px] no-underline font-['Nunito'] font-bold"
        >
          Profile
        </Link>
      
        <Link
          to="/cart"
          className="text-white hover:underline text-[27px] no-underline font-['Nunito'] font-bold"
        >
          Cart
        </Link>

        <Link
          to="/dashboard"
          className="text-white hover:underline text-[27px] no-underline font-['Nunito'] font-bold"
        >
          Dashboard
        </Link>
      </div>

      <div className="flex w-[600px] justify-end items-center">
        hello
      </div>


    </nav>
  );
};

export default Navbar;