import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="space-x-6">
      <Link to="/" className="hover:text-indigo-600">Home</Link>
      <Link to="/about" className="hover:text-indigo-600">About</Link>
      <Link to="/articles" className="hover:text-indigo-600">Articles</Link>
      <Link to="/volunteer" className="hover:text-indigo-600">Volunteer</Link>
      <Link to="/donate" className="hover:text-indigo-600">Donate</Link>
      <Link to="/login" className="hover:text-indigo-600">Login</Link>
    </nav>
  );
}
