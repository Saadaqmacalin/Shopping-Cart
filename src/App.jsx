import { useState, useEffect } from "react";
import ProductList from "./components/ProductList";
import Header from "./components/Header";

const App = () => {
 
  return (
    <>
    <Header/>
     <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Product Catalog</h1>

      {/* {loading && <p>Loading...</p>}
      {error && (
        <div className="error">
          <span className="text-red-600">X </span>
          {error}
        </div>
      )} */}
      <ProductList />
    </div>
    </>
   
  );
};

export default App;
