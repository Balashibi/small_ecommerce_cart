import {
  useSelector,
  useDispatch
} from "react-redux";

import {
  increaseQty,
  decreaseQty,
  removeFromCart,
  clearCart
} from "../features/cart/cartSlice";

function CartPage() {

  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container">

      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <h2>Your Cart is Empty</h2>
      ) : (
        <>
          {cartItems.map((item) => (

            <div
              key={item.id}
              className="cart-item"
            >

              <img
                src={item.image}
                alt={item.name}
              />

              <div>

                <h3>{item.name}</h3>

                <p>
                  ₹{item.price}
                </p>

                <div className="qty-controls">

                  <button
                    onClick={() =>
                      dispatch(
                        decreaseQty(item.id)
                      )
                    }
                  >
                    -
                  </button>

                  <span>
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      dispatch(
                        increaseQty(item.id)
                      )
                    }
                  >
                    +
                  </button>

                </div>

              </div>

              <button
                className="remove-btn"
                onClick={() =>
                  dispatch(
                    removeFromCart(item.id)
                  )
                }
              >
                Remove
              </button>

            </div>

          ))}

          <div className="cart-summary">

            <h2>
              Total : ₹{totalPrice}
            </h2>

            <button
              className="clear-btn"
              onClick={() =>
                dispatch(clearCart())
              }
            >
              Clear Cart
            </button>

          </div>
        </>
      )}

    </div>
  );
}

export default CartPage;