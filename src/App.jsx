import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import "./App.css";
import Navbar from "./components/navbar";
import { ProtectedRoute } from "./components/ProtectedRoute";
import Products from "./pages/products";
import Login from "./pages/login";
//import About from "./pages/about";
import Home from "./pages/home";
import Dashboard from "./pages/dashboard";
import ProductDetails from "./pages/productDetails";

function App() {
    const [darkMode, setDarkMode] = useState(false);

    const toggleDark = () => {
        setDarkMode(!darkMode);
    };
    
    return(
        <div className={darkMode ? "app dark" : "app"}>
            <Navbar darkMode={darkMode} toggleDark={toggleDark} />
            <Routes>
                <Route element={<ProtectedRoute />}>
                    <Route path="/products" element={<Products />} />            
                    <Route path="/dashboard" element={<Dashboard />} />//            
                    <Route path="/products/:id" element={<ProductDetails />} />  
                </Route>
                
                <Route path="/login" element={<Login />} />          
                <Route path="/" element={<Home />} />
                {/* <Route path="/about" element={<About />} /> */}
            </Routes>
        </div>
    )
}

export default App;