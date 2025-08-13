import { Link } from 'react-router-dom';
import React from 'react';
import ProductDetails from '../pages/ProductDetails';


function ProductCard({ title, id, img }) {
    return (
        <>
            <Link to={`/ProductDetails/${id}`}>
            <div className=" bg-white w-[260px] p-4 border mx-auto my-10 text-center rounded-md">
                <img src={img} alt={title} className=" h-32 inline " />
                <h1 className="truncate mt-2">{title}</h1>
            </div>
            </Link>
            
        </>

    )
}

export default ProductCard
