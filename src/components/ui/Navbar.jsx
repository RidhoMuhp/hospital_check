import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <div className="bg-white shadow-md">
          <div className="container mx-auto px-4 py-3 flex justify-between items-center">
            <Link to="/" className="text-xl font-bold text-blue-600">Paperless Hospital</Link>
            <nav>
              <ul className="flex space-x-4">
                <li><Link to="/dashboard" className="text-gray-700 hover:text-blue-600">Dashboard</Link></li>
                <li><Link to="/patients" className="text-gray-700 hover:text-blue-600">Patients</Link></li>
                <li><Link to="/appointments" className="text-gray-700 hover:text-blue-600">Appointments</Link></li>
              </ul>
            </nav>
          </div>
        </div>
    );
}
