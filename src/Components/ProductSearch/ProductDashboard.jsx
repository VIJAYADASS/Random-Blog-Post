import React, { useState, useCallback, useMemo, useRef, useLayoutEffect } from "react";
import SearchInput from "./SearchInput";

const productsList = [
  "Laptop",
  "Mobile",
  "Keyboard",
  "Mouse",
  "Monitor",
  "Tablet",
  "Headphones"
];

function ProductDash() {

  const [count, setCount] = useState(0);
  const [search, setSearch] = useState("");
  const inputRef = useRef(null);
  const listRef = useRef(null);

  
  const handleSearch = useCallback((value) => {
    setSearch(value);
  }, []);


  const filteredProducts = useMemo(() => {
    console.log("Filtering products...");
    return productsList.filter((product) =>
      product.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);


  useLayoutEffect(() => {
    if (listRef.current) {
      console.log("List height:", listRef.current.getBoundingClientRect().height);
    }
  }, [filteredProducts]);

  const focusInput = () => {
    inputRef.current.focusInput();
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Product Search Dashboard</h1>

      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>

      <br /><br />

      <button onClick={focusInput} style={{ marginRight: "20px" }}>
        Focus Search Input
      </button> 

      <SearchInput ref={inputRef} onSearch={handleSearch} />

      <ul ref={listRef}>
        {filteredProducts.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ProductDash;