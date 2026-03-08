import { Link } from "react-router-dom";
import { useAuth } from "../context/authContext";
import {
    Rocket, Package, BarChart3, Search, ShieldCheck,
    ShoppingBag, Moon, DollarSign, ClipboardList, Star, CheckCircle, ArrowRight
} from "lucide-react";

function Home() {
    const {user} = useAuth(); 
    return (
        <div className="container">

            {/* Hero Section */}
            <div className="hero">
                <div className="hero-badge"><Rocket size={14} /> Admin Dashboard v1.0</div>
                <h1>Manage Your Store <span>Smarter</span></h1>
                <p>
                    Track orders, monitor revenue, and manage products —
                    all from one powerful and beautiful dashboard.
                </p>
                <div className="hero-buttons">
                    <Link to="/dashboard" className="btn-primary">
                        Go to Dashboard <ArrowRight size={16} />
                    </Link>
                    <Link to="/products" className="btn-secondary">
                        <ShoppingBag size={16} /> Browse Products
                    </Link>
                </div>
            </div>

            {/* Features Section */}
            <h2 className="section-label">Everything you need</h2>
            <div className="features-section">
                <div className="feature-card">
                    <div className="icon-wrapper icon-blue"><Package size={24} /></div>
                    <h3>Order Management</h3>
                    <p>Track and manage all your orders in real time. Filter by status, date, and customer instantly.</p>
                </div>
                <div className="feature-card">
                    <div className="icon-wrapper icon-purple"><BarChart3 size={24} /></div>
                    <h3>Revenue Analytics</h3>
                    <p>Monitor total revenue, high value orders, and active orders all at a glance.</p>
                </div>
                <div className="feature-card">
                    <div className="icon-wrapper icon-teal"><Search size={24} /></div>
                    <h3>Smart Search</h3>
                    <p>Find any order or product instantly with our fast, real-time search feature.</p>
                </div>
                <div className="feature-card">
                    <div className="icon-wrapper icon-green"><ShieldCheck size={24} /></div>
                    <h3>Secure Access</h3>
                    <p>Protected routes ensure only authenticated users can access sensitive dashboard data.</p>
                </div>
                <div className="feature-card">
                    <div className="icon-wrapper icon-orange"><ShoppingBag size={24} /></div>
                    <h3>Product Catalog</h3>
                    <p>Browse and search your full product catalog with live data from the Fake Store API.</p>
                </div>
                <div className="feature-card">
                    <div className="icon-wrapper icon-indigo"><Moon size={24} /></div>
                    <h3>Dark Mode</h3>
                    <p>Easy on the eyes. Switch between light and dark mode with a single click.</p>
                </div>
            </div>

            {/* Stats Section */}
            <h2 className="section-label">By the numbers</h2>
            <div className="stats-section">
                <div className="metric-card">
                    <div className="icon-wrapper icon-green"><DollarSign size={22} /></div>
                    <div className="metric-label">Total Revenue</div>
                    <div className="metric-value">$1,600</div>
                </div>
                <div className="metric-card">
                    <div className="icon-wrapper icon-blue"><ClipboardList size={22} /></div>
                    <div className="metric-label">Total Orders</div>
                    <div className="metric-value">4</div>
                </div>
                <div className="metric-card">
                    <div className="icon-wrapper icon-orange"><Star size={22} /></div>
                    <div className="metric-label">High Value Orders</div>
                    <div className="metric-value">2</div>
                </div>
                <div className="metric-card">
                    <div className="icon-wrapper icon-teal"><CheckCircle size={22} /></div>
                    <div className="metric-label">Active Orders</div>
                    <div className="metric-value">3</div>
                </div>
            </div>

            {/* CTA Section */}
           <div className="cta-section">
    {!user ? (
        <>
            <h2>Ready to get started?</h2>
            <p>Login to access your full dashboard and start managing your store.</p>
            <Link to="/login" className="btn-primary">
                Login Now <ArrowRight size={16} />
            </Link>
        </>
    ) : (
        <>
            <h2>Welcome back, {user.name}!</h2>
            <p>Here's what's new with your store.</p>
        </>
    )}
</div>
        </div>
    );
}

export default Home;