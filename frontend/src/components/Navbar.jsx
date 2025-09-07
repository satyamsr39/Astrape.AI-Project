import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  }

  return (
    <nav className="bg-gray-900 text-white p-6 flex justify-between items-center">
      <div className="flex gap-6">
        <Link to="/items" className="hover:text-yellow-400 font-bold text-3xl">Items</Link>
        {user && <Link to="/cart" className="hover:text-yellow-400 font-bold text-3xl">Cart</Link>}
      </div>
      <div className="flex gap-4">
        {user ? (
          <button onClick={logout} className="bg-red-500 px-4 py-1 rounded hover:bg-red-600">Logout</button>
        ) : (
          <>
            <Link to="/login" className="hover:text-yellow-400">Login</Link>
            <Link to="/signup" className="hover:text-yellow-400">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}
