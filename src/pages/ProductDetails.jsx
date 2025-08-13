import React from 'react'
import { useParams } from 'react-router-dom';

import { useState, useEffect } from 'react';
import axiox from 'axios';

function ProductDetails() {
  let { id } = useParams()
  let [product, setProduct] = useState([])
  useEffect(() => {
    axiox.get(`https://fakestoreapi.com/products/${id}`).then((product) => {
      setProduct(product.data)
      console.log(product)
    })
  }, [])
  return (
    <>
      <div className='w-[820px] mx-auto my-24 p-4 shadow-xl rounded-lg'>
        <p className="text-sm text-gray-700 mt-2 inline bg-gray-100 px-3 py-1 text-left ">{product.category}</p>

        <div className="flex gap-10 items-center">
          <img src={product.image} alt="Product" className="w-64 h-64 object-cover  m-4" />
          <div className=' m-4'>
            <h2 className="text-xl font-semibold mb-2">{product.title}</h2>
            <p className="text-gray-700 mb-4 ">{product.description}</p>
            <p className="text-lg font-bold ">${product.price}</p>
            <p className="text-sm text-gray-800 mt-2 flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="green" className="bi bi-star-half" viewBox="0 0 16 16">
                <path d="M5.354 5.119 7.538.792A.52.52 0 0 1 8 .5c.183 0 .366.097.465.292l2.184 4.327 4.898.696A.54.54 0 0 1 16 6.32a.55.55 0 0 1-.17.445l-3.523 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256a.5.5 0 0 1-.146.05c-.342.06-.668-.254-.6-.642l.83-4.73L.173 6.765a.55.55 0 0 1-.172-.403.6.6 0 0 1 .085-.302.51.51 0 0 1 .37-.245zM8 12.027a.5.5 0 0 1 .232.056l3.686 1.894-.694-3.957a.56.56 0 0 1 .162-.505l2.907-2.77-4.052-.576a.53.53 0 0 1-.393-.288L8.001 2.223 8 2.226z" />
              </svg>
              {product.rating?.rate} | {product.rating?.count} Reviews
            </p>
            <div className="flex gap-4">
              <button className="bg-green-700 text-white px-4 py-2 rounded mt-4 hover:bg-gray-900 transition-colors">
                Add to Cart
              </button>
              <button className="bg-red-600 text-white px-4 py-2 rounded mt-4 hover:bg-gray-900 transition-colors">
                BuyNow
              </button>
            </div>
          </div>
        </div>

      </div>

    </>
  )
}

export default ProductDetails
