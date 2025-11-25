import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        
        <Link to="/" className="text-2xl font-bold tracking-wide">
          OMDB Movie Explorer
        </Link>

        
        <div className="space-x-6 hidden sm:flex">
          <Link to="/" className="hover:text-blue-400 transition">
            Home
          </Link>
          <Link to="/favorites" className="hover:text-blue-400 transition">
            Favorites
          </Link>
        </div>

       
        <div className="sm:hidden">
          <button className="text-2xl">☰</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
