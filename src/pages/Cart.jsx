import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, changeQuantity, removeFromCart, total, clearCart } = useCart();
  return (
    <div className="container page cart-page">
      <p className="eyebrow">YOUR PICKS</p><h1 className="page-title">Shopping bag<span>.</span></h1>
      {cart.length === 0 ? (
        <div className="empty-cart"><div className="empty-icon">✳</div><h2>Your bag is taking a little break.</h2><p>There are plenty of good finds waiting for you.</p><Link to="/" className="button button-dark">Continue shopping <span>↗</span></Link></div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <article className="cart-item" key={item.id}>
                <div className="cart-thumb"><img src={item.image} alt={item.title} /></div>
                <div className="cart-item-info"><p className="category-label">{item.category}</p><h3>{item.title}</h3><strong>${item.price.toFixed(2)}</strong>
                  <div className="quantity-control"><button onClick={() => changeQuantity(item.id, -1)} aria-label="Decrease quantity">−</button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.id, 1)} aria-label="Increase quantity">＋</button></div>
                </div>
                <div className="cart-item-end"><strong>${(item.price * item.quantity).toFixed(2)}</strong><button className="remove-button" onClick={() => removeFromCart(item.id)}>Remove</button></div>
              </article>
            ))}
            <button className="clear-button" onClick={clearCart}>Clear bag</button>
          </div>
          <aside className="order-summary"><p className="eyebrow">ORDER SUMMARY</p><div className="summary-line"><span>Subtotal</span><strong>${total.toFixed(2)}</strong></div><div className="summary-line"><span>Shipping</span><strong>Free</strong></div><div className="summary-total"><span>Total</span><strong>${total.toFixed(2)}</strong></div><button className="button button-dark checkout-button" onClick={() => alert("This is a demo storefront. Checkout is not connected.")}>Continue to checkout <span>↗</span></button><p className="shipping-note">Checkout is a demo feature.</p></aside>
        </div>
      )}
    </div>
  );
}