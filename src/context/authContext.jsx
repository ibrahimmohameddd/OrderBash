import { useState, useContext, createContext } from 'react'

const AuthContext = createContext();

const USERS = [
    { username: "admin", password: "1234", name: "Admin User" },
    { username: "manager", password: "1234", name: "Manager" }
];

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        try {
            const stored = localStorage.getItem("orderdash_user");
            return stored ? JSON.parse(stored) : null;
        } catch {
            return null;
        }
    });

    function login(username, password) {
        const found = USERS.find(
            u => u.username.toLowerCase() === username.toLowerCase() && u.password === password
        );
        if (found) {
            const userData = { name: found.name, username: found.username };
            setUser(userData);
            localStorage.setItem("orderdash_user", JSON.stringify(userData));
            return { success: true };
        }
        return { success: false, error: "Invalid username or password" };
    }

    function logout() {
        setUser(null);
        localStorage.removeItem("orderdash_user");
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

const useAuth = () => {
    return useContext(AuthContext);
}

export { AuthProvider, useAuth }