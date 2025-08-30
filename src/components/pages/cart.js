import React from "react";

export default function Cart({ cart, removeFromCart, clearCart }) {
  // Calculate total amount
  const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);

  // Checkout handler
  const handleCheckout = () => {
    if (cart.length === 0) return;

    // Play notification sound
    const audio = new Audio(
      "https://www.soundjay.com/buttons/sounds/button-3.mp3"
    );
    audio.play();

    // Show success message
    alert("✅ Thank you for your purchase! Your order has been placed.");

    // Clear the cart
    clearCart();
  };

  return (
    <div style={{ padding: "40px", maxWidth: "1000px", margin: "0 auto" }}>
      <h2 style={{ textAlign: "center", color: "#228B22" }}>🛒 Your Cart</h2>
      {cart.length === 0 ? (
        <p style={{ textAlign: "center" }}>Cart is empty</p>
      ) : (
        <>
          {/* Product cards grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
              gap: "20px",
              marginTop: "20px",
            }}
          >
            {cart.map((item) => (
              <div
                key={item.id}
                style={{
                  background: "#fff",
                  borderRadius: "12px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  padding: "16px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  transition: "transform 0.2s ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.03)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "cover",
                    borderRadius: "10px",
                    marginBottom: "12px",
                  }}
                />
                <h4 style={{ margin: "8px 0", textAlign: "center" }}>
                  {item.name}
                </h4>
                <p
                  style={{
                    fontWeight: "bold",
                    color: "#228B22",
                    margin: "4px 0",
                  }}
                >
                  ₹{item.price}
                </p>
                <button
                  onClick={() => removeFromCart(item.id)}
                  style={{
                    marginTop: "12px",
                    padding: "8px 16px",
                    background: "#ff4d4f",
                    color: "#fff",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    width: "100%",
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* Total + Checkout */}
          <div
            style={{
              marginTop: "30px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ fontWeight: "bold", fontSize: "1.3em", color: "#333" }}>
              Total: ₹{totalAmount}
            </div>

            <button
              onClick={handleCheckout}
              style={{
                padding: "12px 24px",
                background: "#228B22",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "1em",
                fontWeight: "bold",
              }}
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}
