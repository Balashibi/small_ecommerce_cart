import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {

  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="navbar">

      <div className="logo">
        SHOPMATE
      </div>

      <ul className="nav-links">

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/men">Men</Link>
        </li>

        <li>
          <Link to="/women">Women</Link>
        </li>

        <li>
          <Link to="/kids">Kids</Link>
        </li>

        <li>
          <Link to="/cart">
            Cart ({totalItems})
          </Link>
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;