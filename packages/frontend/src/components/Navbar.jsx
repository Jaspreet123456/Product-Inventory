import { Link, useLocation } from 'react-router-dom';
import { PackageSearch, PlusCircle, LayoutList } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  
  const isActive = (path) => {
    return location.pathname === path ? "bg-primary-50 text-primary-600" : "text-gray-600 hover:bg-gray-50 hover:text-primary-500";
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-primary-500 text-white p-2 rounded-lg group-hover:bg-primary-600 transition-colors">
                <PackageSearch size={24} />
              </div>
              <span className="font-bold text-xl text-gray-900 tracking-tight">Work Mentor</span>
            </Link>
          </div>
          <div className="flex items-center space-x-2">

            <Link to="/products" className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all ${isActive('/products')}`}>
              <LayoutList size={18} /> <span className="hidden sm:inline">Products</span>
            </Link>
            <Link to="/products/add" className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all ${isActive('/products/add')}`}>
              <PlusCircle size={18} /> <span className="hidden sm:inline">Add Product</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
