function Cart({ cartItems, onIncrease, onDecrease, onRemove }) {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section className="cart-section" id="cart">
      <h2>Your Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p className="empty-cart">
          Your cart is empty. Treat yourself to something sweet!
        </p>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>KSh {item.price.toLocaleString("en-KE")}</p>

                  <div className="quantity-controls">
                    <button onClick={() => onDecrease(item.id)}>
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => onIncrease(item.id)}>
                      +
                    </button>
                  </div>
                </div>

                <button
                  className="remove-button"
                  onClick={() => onRemove(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-total">
            <h3>
              Total: KSh {total.toLocaleString("en-KE")}
            </h3>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;
