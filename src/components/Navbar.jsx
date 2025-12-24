import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <nav className="bg-white shadow p-4">
      <div className="flex justify-between container mx-auto">
        <Link to="/" className="font-bold text-brand text-xl">Santhosh Technologies</Link>
        <div className="space-x-4">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/internships">Internships</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </nav>
  );
}