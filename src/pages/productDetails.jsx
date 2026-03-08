import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Star, Tag } from "lucide-react";
import LoadingSpinner from "../components/LoadingSpinner";

function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        fetch(`https://fakestoreapi.com/products/${id}`)
            .then(res => res.json())
            .then(data => {
                setProduct(data);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            })
    }, [id]);

    if (loading) return <LoadingSpinner />;
    if (error) return <div className="container"><div className="error-message">Error loading product: {error}</div></div>;
    if (!product) return <div className="container"><div className="empty-state">Product not found</div></div>;

    return (
        <div className="container">
            <button className="btn-back" onClick={() => navigate('/products')}>
                <ArrowLeft size={18} /> Back to Products
            </button>
            <div className="product-detail-card">
                <div className="product-detail-image-wrapper">
                    <img className="product-detail-image" src={product.image} alt={product.title} />
                </div>
                <div className="product-detail-info">
                    <span className="product-category"><Tag size={12} /> {product.category}</span>
                    <h2>{product.title}</h2>
                    <div className="product-price">${product.price.toFixed(2)}</div>
                    {product.rating && (
                        <div className="product-rating">
                            <Star size={16} className="star-filled" />
                            <span>{product.rating.rate}</span>
                            <span className="rating-count">({product.rating.count} reviews)</span>
                        </div>
                    )}
                    <p className="product-description">{product.description}</p>
                </div>
            </div>
        </div>
    )
}

export default ProductDetails;