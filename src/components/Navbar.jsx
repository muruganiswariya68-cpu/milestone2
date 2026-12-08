import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { itemCount } = useCart();
  return (
    <header className="site-header">
      <nav className="nav container">
        <Link to="/" className="brand"><span className="brand-mark">s</span> shopease<span className="brand-dot">.</span></Link>
        <div className="nav-links">
          <NavLink to="/" end>Shop</NavLink>
          <NavLink to="/cart" className="cart-link">Bag <span className="cart-count">{itemCount}</span></NavLink>
        </div>
      </nav>
    </header>
  );
}