import { useEffect, useState } from "react";
import { getItems, addToCart } from "../api";

export default function Items() {
  const [items, setItems] = useState([]);
  const [category, setCategory] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    fetchItems();
  }, [category, maxPrice]);

  async function fetchItems() {
    try {
      const filters = {};
      if (category) filters.category = category;
      if (maxPrice) filters.maxPrice = maxPrice;

      const data = await getItems(filters);
      setItems(data);
    } catch (err) {
      console.error(err);
    }
  }

  async function handleAdd(itemId) {
    try {
      await addToCart(itemId, 1);
      alert("Added to cart");
    } catch (err) {
      alert(err.message);
    }
  }

  // Helper to format price in ₹
  const formatPrice = (price) => `₹${price.toLocaleString("en-IN")}`;

  return (
    <div className="p-6">
      {/* Filters */}
      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="border p-2 rounded"
        />
        <button
          onClick={fetchItems}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Apply Filters
        </button>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {items.map((item) => (
          <div key={item._id} className="bg-white shadow-lg rounded-lg p-4">
            <h3 className="text-lg font-bold">{item.name}</h3>
            <p className="text-gray-700">{formatPrice(item.price)}</p>
            <p className="text-gray-500">{item.category}</p>
            <button
              onClick={() => handleAdd(item._id)}
              className="mt-3 bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
