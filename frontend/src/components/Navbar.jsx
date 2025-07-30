// src/components/Navbar.jsx
import { Link, NavLink } from 'react-router-dom';
export default function Navbar() {
  const active = "text-blue-500 border-b-2 border-blue-500";
  const inactive = "text-gray-700";
  return (
    <header className="bg-white shadow">
      <nav className="container mx-auto p-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">ECG Care</Link>
        <div className="space-x-6">
          <NavLink to="/signal" className={({ isActive }) => isActive ? active : inactive}>Signal Analysis</NavLink>
          <NavLink to="/image" className={({ isActive }) => isActive ? active : inactive}>Image Analysis</NavLink>
          <NavLink to="/history" className={({ isActive }) => isActive ? active : inactive}>History</NavLink>
        </div>
      </nav>
    </header>
  );
}