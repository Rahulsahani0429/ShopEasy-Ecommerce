import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Logged out ✅");
    navigate("/login");
  };

  return (
    <nav className="nav">
      <Link className="brand" to="/">
        ShopEasy
      </Link>

      <div className="navLinks">
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart</Link>

        {user && <Link to="/orders">My Orders</Link>}

        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link className="btn" to="/register">
              Register
            </Link>
          </>
        ) : (
          <button className="btn" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
