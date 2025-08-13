import ProductCard from '../components/ProductCard';
import { useState } from 'react';
import { useEffect } from 'react';

import axios from 'axios';


function Home() {

  let [products, setProducts] = useState([])
  
  useEffect(() => {
    axios.get('https://fakestoreapi.com/products')
      .then((products) => {
        setProducts(products.data)
        console.log(products.data)
      })
  }, [])

  let trending = products.filter(product => product.rating.rate > 4.5)

  return (
    <>

      <div className='bg-gray-100 shadow-md'>
        <h1 className="text-3xl font-bold p-4 ">Trending Products</h1>
        <div className='flex flex-wrap gap-2 bg-white justify-center mx-auto '>
          {
            trending.map(product => <ProductCard img={product.image} title={product.title} key={product.id} id={product.id} />)

          }

        </div>
      </div>
      <div className='bg-gray-100 '>
        <h1 className="text-3xl font-bold p-4 text-center ">Our Products</h1>
        <div className="flex flex-wrap gap-4 justify-center w-[90vw] mx-auto ">
        {
          products.length > 0 ? 
          products.map(product => <ProductCard title={product.title} key={product.id} id={product.id} img={product.image} />)
         : <p>Loading.....</p>
        }
      </div>
    </div>

     

    </>


  )
}

export default Home
