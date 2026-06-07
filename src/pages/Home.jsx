import React, { useEffect } from 'react';
import { Categories, mockData } from '../assets/mockData'; 
import HeroImage from '../assets/images/hero-page.jpg';
import InfoSections  from '../components/InfoSections';
import CategorySection from '../components/CategorySection';
import { setProducts } from '../redux/ProductSlice';
import { useDispatch, useSelector } from 'react-redux';
import ProductCard from "../components/ProductCard";
import Shop from './Shop';


const Home = () => {
   const dispatch = useDispatch()
   const products = useSelector(state => state.product)
   useEffect(()=> {
    dispatch(setProducts(mockData))
   }, [])

  return (

    
    <div className='bg-white mt-2 px-4 md:px-16 lg:px-24'>
     <div className="w-full py-4">
  <div className="w-full mt-8 md:mt-0 relative overflow-hidden">
    <img
      src={HeroImage}
      alt="Hero Banner"
      className="w-full h-auto object-cover block"
    />
  </div>
</div>

        
       <CategorySection />
<br/>
<br/>
       <div className='container mx-auto py-12'>
        <h2 className='text-2xl font-bold mb-6 text-center'>Top Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 cursor-pointer">
          {products.products.slice(0, 5).map(((product) => (
            <ProductCard product={product}/>
         )))}
        </div>
       </div>
       <Shop />
       <InfoSections />

      </div>
  )
}

export default Home