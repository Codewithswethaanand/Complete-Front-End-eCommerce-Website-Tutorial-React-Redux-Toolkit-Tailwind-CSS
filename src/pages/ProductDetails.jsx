import React, { useEffect, useState } from 'react';
import { FaCarSide, FaQuestion } from 'react-icons/fa';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';

const ProductDetails = () => {
  const { id } = useParams();
  const products = useSelector((state) => state.product.products);
  const [product, setProduct] = useState(null);

  useEffect(() => {
    console.log("URL ID:", id);
  console.log("Products:", products);

    const newProduct = products.find(
      (product) => product.id === parseInt(id)
    );
      console.log("Found Product:", newProduct);
    setProduct(newProduct);
  }, [id, products]);

  if (!product) return <div className="text-center py-10">Loading...</div>;

  return (
    <div className="container mx-auto py-8 px-4 md:px-16 lg:px-24">
      <div className="flex flex-col md:flex-row gap-x-16">
        
        {/* Product Image */}
        <div className="md:w-1/2 py-4 shadow-md md:px-8 h-96 flex justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="h-full object-contain"
          />
        </div>

        {/* Product Information */}
        <div className="md:w-1/2 p-4 shadow-md md:p-16 flex flex-col gap-y-4">
          <h2 className="text-3xl font-semibold">{product.name}</h2>

          <p className="text-xl font-semibold text-gray-800">
            ${product.price}
          </p>

          <div className="flex items-center gap-x-2">
            <input
              id="quantity"
              type="number"
              min="1"
              defaultValue="1"
              className="border p-2 w-20"
            />

            <button className="bg-[#e48f76] text-white py-2 px-4 hover:bg-red-800 rounded">
              Add to Cart
            </button>
          </div>

          <div className="flex flex-col gap-y-4 mt-4">
            <p className="flex items-center">
              <FaCarSide className="mr-1" />
              Delivery & Return
            </p>

            <p className="flex items-center">
              <FaQuestion className="mr-1" />
              Ask a Question
            </p>
          </div>
        </div>
      </div>

      {/* Product Description */}
      <div className="mt-8">
        <h3 className="text-xl font-bold mb-2">
          Product Description
        </h3>

        <p>
          Product description will go here.
        </p>
      </div>
    </div>
  );
};

export default ProductDetails;