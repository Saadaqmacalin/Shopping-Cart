import React, { createContext, useState, useEffect, useContext } from "react";

// 1. Create the context
const productContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch("/api/products");
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();
        console.log(data);
        setProducts(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, []);

  return (
    <productContext.Provider value={{ products, loading, error }}>
      {children}
    </productContext.Provider>
  );
};

export function useProducts(){
  return useContext(productContext)
}