import { useEffect, useState } from "react";
import { getCart, removeFromCart } from "../api";

export default function Cart() {
  const [cart, setCart] = useState([]);

  async function loadCart() {
    try {
      setCart(await getCart());
    } catch (err) {
      alert(err.message);
    }
  }

  useEffect(() => {
    loadCart();
  }, []);

  async function handleRemove(itemId) {
    try {
      await removeFromCart(itemId, 1);
      loadCart();
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div className="grid gap-4">
          {cart.map(c => (
            <div key={c.itemId._id} className="bg-white shadow-lg rounded-lg p-4 flex justify-between items-center">
              <div>
                <h4 className="font-bold">{c.itemId.name}</h4>
                <p>Qty: {c.qty}</p>
              </div>
              <button
                onClick={() => handleRemove(c.itemId._id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
