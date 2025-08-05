import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import logo from '../assets/spectrumlogotransparent.png';

export default function Header() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <Link to="/">
            <img src={logo} alt="Logo" className="h-12 w-auto" />
          </Link>
          <span className="text-2xl font-bold text-indigo-600">The Spectrum Initiative</span>
        </div>
        <Navbar />
      </div>
    </header>
  );
}
