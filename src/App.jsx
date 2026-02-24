import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [sortOrder, setSortOrder] = useState("low"); // low or high
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => {
        setProducts(res.data.products);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  
  const filteredProducts = products.filter((prod) => prod.price >= 10);

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === "low") {
      return a.price - b.price;
    } else {
      return b.price - a.price;
    }
  });

  if (loading) {
    return <h2 className="loading">Loading products...</h2>;
  }

  return (
    <div className="container">
      <h2>Product List (Price ≥ 10)</h2>

      <div className="sort-box">
        <label>Sort by Price: </label>
        <select onChange={(e) => setSortOrder(e.target.value)}>
          <option value="low">Low → High</option>
          <option value="high">High → Low</option>
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Price (₹)</th>
            <th>Rating ⭐</th>
            <th>Shipping</th>
            <th>Return Policy</th>
            <th>Thumbnail</th>
          </tr>
        </thead>

        <tbody>
          {sortedProducts.map((prod) => (
            <tr key={prod.id}>
              <td>{prod.id}</td>
              <td>{prod.title}</td>
              <td>₹ {prod.price * 83}</td>
              <td>{prod.rating}</td>
              <td>Free Shipping</td>
              <td>7 Days Return</td>
              <td>
                <img
                  src={prod.thumbnail}
                  alt={prod.title}
                  width="60"
                  className="thumbnail"
                  onClick={() => window.open(prod.thumbnail, "_blank")}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
