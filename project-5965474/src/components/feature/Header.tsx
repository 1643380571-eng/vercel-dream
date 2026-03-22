import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = location.pathname === '/';

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || !isHome ? 'bg-white shadow-md' : 'bg-transparent'}`}>
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 cursor-pointer">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <i className={`ri-book-open-line text-4xl bg-gradient-to-br from-pink-500 to-purple-600 bg-clip-text text-transparent ${isScrolled || !isHome ? '' : 'drop-shadow-lg'}`}></i>
            </div>
            <span className={`text-2xl font-bold ${isScrolled || !isHome ? 'text-gray-800' : 'text-white'}`}>
              故事绘本 AI
            </span>
          </Link>
          
          <div className="flex items-center gap-8">
            <Link 
              to="/" 
              className={`font-medium transition-colors cursor-pointer ${isScrolled || !isHome ? 'text-gray-700 hover:text-primary' : 'text-white hover:text-accent'}`}
            >
              首页
            </Link>
            <Link 
              to="/create" 
              className={`font-medium transition-colors cursor-pointer ${isScrolled || !isHome ? 'text-gray-700 hover:text-primary' : 'text-white hover:text-accent'}`}
            >
              创作
            </Link>
            <Link 
              to="/create" 
              className="px-6 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-medium hover:shadow-lg transition-all duration-200 whitespace-nowrap cursor-pointer"
            >
              开始创作
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
