import { Link } from "react-router";

const Navbar = () => {
  const linkClass = "text-white hover:underline text-[27px] no-underline font-['Nunito'] font-bold";
  return (
    //Divides navbar into three parts, Title, pages and search
    <nav className="h-[116px] w-full flex justify-between gap-5 p-2 mb-3 bg-[#059CB7] ">
      <div className="text-white items-center text-[55px] flex  p-7 justify-start  w-[600px] font-['Playfair_Display_SC'] font-bold">
        WellNest
      </div>
      
      <div className="flex gap-18 items-center">
        <Link to="/" className={linkClass}>Home</Link>

        <Link to="/profile" className={linkClass}>Profile</Link>
      
        <Link to="/cart" className={linkClass}>Cart</Link>

        <Link to="/dashboard" className={linkClass}>Dashboard</Link>
      </div>

      <div className="flex w-[600px] justify-end items-center">
        Temp
      </div>


    </nav>
  );
};

export default Navbar;