import { useEffect, useState } from "react";
import Header from "./components/Header";
import Filters from "./components/Filters";
import ProductGrid from "./components/ProductGrid";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [showFilter, setShowFilter] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div>
      <Header />

      <section className="title-section">
        <h1>DISCOVER OUR PRODUCTS</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
      </section>

      <div className="filter-toggle">
        <button onClick={() => setShowFilter(!showFilter)}>
          {showFilter ? "HIDE FILTER" : "SHOW FILTER"}
        </button>
      </div>

      <div className="layout">
        {showFilter && <Filters />}
        <ProductGrid products={products} />
      </div>
    </div>
  );
}

export default App;
