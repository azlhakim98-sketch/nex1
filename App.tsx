
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Menu, X, ChevronDown, Cpu, Shield, Zap, Layers, 
  ArrowRight, Mail, Phone, MapPin, MessageCircle,
  Globe, LayoutGrid, Sparkles, Database, Users
} from 'lucide-react';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ReadyMadeSolutionsPage from './pages/ReadyMadeSolutionsPage';
import CustomSolutionsPage from './pages/CustomSolutionsPage';
import SolutionDetailPage from './pages/SolutionDetailPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';
import DemoPage from './pages/DemoPage';

// Components
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setDropdownOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { 
      name: 'Solutions', 
      path: '#', 
      dropdown: [
        { name: 'Ready-Made Solutions', path: '/solutions/ready-made' },
        { name: 'Customized AI Solutions', path: '/solutions/custom' }
      ] 
    },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/10 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Cpu className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tighter text-white">NEXORA<span className="text-blue-500">.</span>AI</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                {link.dropdown ? (
                  <div 
                    className="flex items-center space-x-1 text-gray-300 hover:text-white cursor-pointer transition-colors font-medium"
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                  >
                    <span>{link.name}</span>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                ) : (
                  <Link 
                    to={link.path} 
                    className={`font-medium transition-colors ${location.pathname === link.path ? 'text-blue-500' : 'text-gray-300 hover:text-white'}`}
                  >
                    {link.name}
                  </Link>
                )}

                {link.dropdown && (
                  <div className={`absolute top-full left-0 mt-4 w-56 glass rounded-xl shadow-2xl overflow-hidden transition-all duration-300 transform origin-top ${dropdownOpen || 'hidden group-hover:block'} animate-in fade-in slide-in-from-top-2`}>
                    <div className="p-2 flex flex-col">
                      {link.dropdown.map((sub) => (
                        <Link 
                          key={sub.name} 
                          to={sub.path} 
                          className="px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <Link to="/request-demo" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-lg shadow-blue-600/30">
              Request Demo
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden absolute w-full glass shadow-2xl transition-all duration-300 ${isOpen ? 'top-full opacity-100' : 'top-[-500px] opacity-0'}`}>
        <div className="px-4 pt-2 pb-6 space-y-2">
          {navLinks.map((link) => (
            <div key={link.name}>
              {link.dropdown ? (
                <>
                  <div className="px-3 py-2 text-gray-300 font-semibold">{link.name}</div>
                  {link.dropdown.map((sub) => (
                    <Link key={sub.name} to={sub.path} className="block px-6 py-2 text-gray-400 hover:text-white">{sub.name}</Link>
                  ))}
                </>
              ) : (
                <Link to={link.path} className="block px-3 py-2 text-gray-300 hover:text-white font-semibold transition-colors">{link.name}</Link>
              )}
            </div>
          ))}
          <Link to="/request-demo" className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold mt-4">
            Request Demo
          </Link>
        </div>
      </div>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-black border-t border-white/5 pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center space-x-2 mb-6">
            <Cpu className="text-blue-500 w-8 h-8" />
            <span className="text-xl font-bold text-white">NEXORA.AI</span>
          </Link>
          <p className="text-gray-400 leading-relaxed mb-6">
            Empowering businesses through intelligent digital solutions and scalable AI architecture.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:bg-blue-600/20 transition-all"><Globe className="w-5 h-5" /></a>
            <a href="#" className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:bg-blue-600/20 transition-all"><Users className="w-5 h-5" /></a>
            <a href="#" className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:bg-blue-600/20 transition-all"><LayoutGrid className="w-5 h-5" /></a>
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-6">Solutions</h4>
          <ul className="space-y-4 text-gray-400">
            <li><Link to="/solutions/ai-hiring" className="hover:text-blue-500 transition-colors">AI Hiring Solution</Link></li>
            <li><Link to="/solutions/ielts-mock" className="hover:text-blue-500 transition-colors">IELTS Mock Platform</Link></li>
            <li><Link to="/solutions/multivendor-ecommerce" className="hover:text-blue-500 transition-colors">eCommerce Marketplaces</Link></li>
            <li><Link to="/solutions/custom" className="hover:text-blue-500 transition-colors">Custom AI Development</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Company</h4>
          <ul className="space-y-4 text-gray-400">
            <li><Link to="/about" className="hover:text-blue-500 transition-colors">About Us</Link></li>
            <li><Link to="/blog" className="hover:text-blue-500 transition-colors">Latest News</Link></li>
            <li><Link to="/contact" className="hover:text-blue-500 transition-colors">Contact</Link></li>
            <li><Link to="/about" className="hover:text-blue-500 transition-colors">Future Roadmap</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Contact Us</h4>
          <ul className="space-y-4 text-gray-400">
            <li className="flex items-start space-x-3">
              <Mail className="w-5 h-5 text-blue-500 mt-1" />
              <span>contact@nexora.ai</span>
            </li>
            <li className="flex items-start space-x-3">
              <Phone className="w-5 h-5 text-blue-500 mt-1" />
              <span>+1 (555) 000-0000</span>
            </li>
            <li className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-blue-500 mt-1" />
              <span>Innovation Hub, Silicon Valley, CA</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-white/5 pt-8 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Nexora AI Technologies. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/solutions/ready-made" element={<ReadyMadeSolutionsPage />} />
            <Route path="/solutions/custom" element={<CustomSolutionsPage />} />
            <Route path="/solutions/:id" element={<SolutionDetailPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/request-demo" element={<DemoPage />} />
          </Routes>
        </main>
        <Footer />
        
        {/* Quick Contact Floating Buttons */}
        <div className="fixed bottom-8 right-8 z-40 flex flex-col space-y-4">
          <a 
            href="https://wa.me/1234567890" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform duration-300"
          >
            <MessageCircle className="w-7 h-7" />
          </a>
        </div>
      </div>
    </Router>
  );
}
