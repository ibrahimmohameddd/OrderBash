import { Navigate, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/authContext";
import { useState } from "react";
import { LogIn, User, Lock, AlertCircle } from "lucide-react";

function Login() {
    const { login, user } = useAuth();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const location = useLocation();

    const from = location.state?.from || "/dashboard";

    const handleLogin = (e) => {
        e?.preventDefault?.();
        if (!username.trim() || !password.trim()) {
            setError("Please enter both username and password");
            return;
        }
        const result = login(username, password);
        if (result.success) {
            navigate(from, { replace: true });
        } else {
            setError(result.error);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") handleLogin();
    };

    if (user) return <Navigate to="/dashboard" replace />;

    return (
        <div className="login-page">
            <div className="login-card">
                <div className="login-header">
                    <div className="login-icon-wrapper">
                        <LogIn size={28} />
                    </div>
                    <h2>Welcome Back</h2>
                    <p className="login-subtitle">Login to access your dashboard</p>
                </div>

                {error && (
                    <div className="error-message">
                        <AlertCircle size={16} /> {error}
                    </div>
                )}

                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label><User size={14} /> Username</label>
                        <input
                            type="text"
                            placeholder="Enter your username"
                            value={username}
                            onChange={(e) => { setUsername(e.target.value); setError(""); }}
                            onKeyDown={handleKeyDown}
                            autoFocus
                        />
                    </div>
                    <div className="form-group">
                        <label><Lock size={14} /> Password</label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => { setPassword(e.target.value); setError(""); }}
                            onKeyDown={handleKeyDown}
                        />
                    </div>
                    <button className="btn-primary" type="submit">
                        <LogIn size={18} /> Login
                    </button>
                </form>

                <div className="login-hint">
                    <p>Demo credentials: <strong>admin</strong> / <strong>1234</strong></p>
                </div>
            </div>
        </div>
    )
}

export default Login;