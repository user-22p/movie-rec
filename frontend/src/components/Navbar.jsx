import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Film, LogOut, User as UserIcon } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar p-4">
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        <Link to="/" className="brand flex items-center gap-2">
          <Film className="text-primary" />
          StreamLine
        </Link>
        
        <div className="nav-links flex items-center gap-6">
          <Link to="/">Home</Link>
          {user ? (
            <>
              <Link to="/favorites">Favorites</Link>
              <Link to="/history">History</Link>
              <div className="flex items-center gap-4 ml-4 pl-4 border-l border-white/10">
                <span className="flex items-center gap-2 text-sm text-gray-300">
                  <UserIcon size={16} /> {user.name}
                </span>
                <button onClick={handleLogout} className="flex items-center gap-1 text-red-400 hover:text-red-300">
                  <LogOut size={16} /> Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="bg-primary px-4 py-2 rounded-lg text-white hover:bg-primary-hover transition" style={{color: 'white'}}>Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
