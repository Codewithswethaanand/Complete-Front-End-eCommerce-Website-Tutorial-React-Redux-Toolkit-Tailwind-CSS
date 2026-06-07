import React from 'react'
import { FaStar } from 'react-icons/fa'
import { addToCart } from '../redux/CartSlice'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'



const ProductCard = ({product}) => {
   
  const dispatch =useDispatch()
  const handleAddToCart = (e, product) => {
      e.stopPropagation() 
      e.preventDefault()
      dispatch(addToCart(product))
      alert("Product Added Succesfully")
  }
  return (
    <Link to={`/product/${product.id}`}>
  <div className='bg-white p-4 shadow rounded relative border 
    transform transition-transform duration-300 hover:scale-105'>

    <img
      src={product.image}
      alt={product.name}
      className='w-full h-48 object-contain mb-4'
    />

    <h3 className='text-lg font-semibold'>{product.name}</h3>
    <p className='text-gray-500'>${product.price}</p>

    <div className='flex items-center mt-2'>
      <FaStar className='text-yellow-500' />
      <FaStar className='text-yellow-500' />
      <FaStar className='text-yellow-500' />
      <FaStar className='text-yellow-500' />
    </div>

    <br />

    {/* FIXED Add to cart (always visible, touch-friendly) */}
    <div
      onClick={(e) => {
        e.preventDefault();   // stops Link navigation
        e.stopPropagation();  // prevents bubbling to Link
        handleAddToCart(e, product);
      }}
    >
      <span
        className='block w-full mt-2 py-2 bg-[#e48f76] text-white text-sm text-center rounded
                  bg-[#e48f76] transition-all'
      >
        Add to cart
      </span>
    </div>

  </div>
</Link>
  )
}

export default ProductCard