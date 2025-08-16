import React, { useEffect, useState } from 'react';
import './App.css';

const App = () => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);

  const fetchData = async () => {
    const res = await fetch("https://dummyjson.com/products?limit=80");
    const data = await res.json();
    console.log(data);
    setProducts(data.products);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const itemsPerPage = 15;
  const totalPages = Math.ceil(products.length / itemsPerPage);

  return (
    <div>
      {products.length > 0 && (
        <div className="App">
          {products
            .slice((page - 1) * itemsPerPage, page * itemsPerPage)
            .map((prod) => (
              <span className="products" key={prod.id}>
                <img src={prod.thumbnail} alt={prod.title} />
                <span>{prod.title}</span>
              </span>
            ))}
        </div>
      )}

      {products.length > 0 && (
        <div className="pagination">
          <span
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            style={{ cursor: "pointer" }}
          >
            ⬅️
          </span>
          {[...Array(totalPages)].map((_, i) => (
            <span
              key={i}
              onClick={() => setPage(i + 1)}
              style={{
                cursor: "pointer",
                fontWeight: page === i + 1 ? "bold" : "normal",
                margin: "0 5px",
              }}
            >
              {i + 1}
            </span>
          ))}
          <span
            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            style={{ cursor: "pointer" }}
          >
            ➡️
          </span>
        </div>
      )}
    </div>
  );
};

export default App;
