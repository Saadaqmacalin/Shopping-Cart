import React, { useContext } from 'react'
import ProductCard from '../components/ProductCard'
import { useProducts } from '../Context/ProductContext'

const ProductList = () => {
  const { products,loading,error } = useProducts()
  
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {loading && <h2>Loading...</h2>}
      {error && 
      <div className='error'>
        <span className='text-2xl font-bold text-red-900'>X</span>{error}
        </div>}
        {products.map((product) => (
         <ProductCard  key={product.id} product={product} />
        ))}
    </div>
  )
}

export default ProductList