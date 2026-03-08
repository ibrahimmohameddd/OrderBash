import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";
import { Sun, Moon, LogIn, LogOut, Home, ShoppingBag, LayoutDashboard } from "lucide-react";

function Navbar({ darkMode, toggleDark }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                <div className="nav-logo">OrderDash</div>

                <div className="nav-links">
                    <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>
                        <Home size={16} /> Home
                    </NavLink>
                    <NavLink to="/products" className={({ isActive }) => isActive ? "active" : ""}>
                        <ShoppingBag size={16} /> Products
                    </NavLink>
                    <NavLink to="/dashboard" className={({ isActive }) => isActive ? "active" : ""}>
                        <LayoutDashboard size={16} /> Dashboard
                    </NavLink>
                </div>

                <div className="nav-actions">
                    {user && <span className="nav-greeting">Welcome, {user.name}</span>}
                    <button className="btn-icon" onClick={toggleDark} aria-label="Toggle dark mode">
                        {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                    </button>
                    {!user ? (
                        <NavLink to="/login" className="btn-login">
                            <LogIn size={16} /> Login
                        </NavLink>
                    ) : (
                        <button className="btn-logout" onClick={handleLogout}>
                            <LogOut size={16} /> Logout
                        </button>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;