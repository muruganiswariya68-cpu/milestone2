import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Loader from "../components/Loader";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        if (!response.ok) throw new Error("Product not found.");
        return response.json();
      })
      .then((data) => { if (active) setProduct(data); })
      .catch((err) => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  if (loading) return <div className="container page"><Loader /></div>;
  if (error || !product) return <div className="container page status">{error || "Product not found."} <Link to="/">Back to shop</Link></div>;

  return (
    <div className="container page">
      <Link to="/" className="back-link">← Back to shop</Link>
      <section className="detail-layout">
        <div className="detail-image"><img src={product.image} alt={product.title} /></div>
        <div className="detail-copy">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.title}</h1>
          <div className="detail-rating">★ {product.rating?.rate} <span>({product.rating?.count} reviews)</span></div>
          <p className="detail-description">{product.description}</p>
          <p className="detail-price">${product.price.toFixed(2)}</p>
          <button className="button button-dark" onClick={() => addToCart(product)}>Add to bag <span>＋</span></button>
          <p className="shipping-note">✳ Easy everyday shopping · Secure checkout demo</p>
        </div>
      </section>
    </div>
  );
}