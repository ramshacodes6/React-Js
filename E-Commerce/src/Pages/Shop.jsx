
import React, { useState, useEffect } from 'react';

function Shop() {

  const [Products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    async function fetchProducts() {

      try {

        const response = await fetch(
          "https://kolzsticks.github.io/Free-Ecommerce-Products-Api/main/products.json"
        );

        if (!response.ok) {
          throw new Error("Something went wrong!");
        }

        const data = await response.json();

        // API response handling
        const productList = Array.isArray(data)
          ? data
          : data.products || [];

        setProducts(productList);

      } catch (error) {

        console.log(error);
        setError("Unable to load products!");

      } finally {

        setLoading(false);

      }

    }

    fetchProducts();

  }, []);

  return (
    <>

      {/* Heading */}

      <h1 className="text-3xl font-bold p-8 text-center text-cyan-600">
        Our Products
      </h1>

      {/* Loading */}

      {loading ? (

        <h2 className="text-center text-xl text-cyan-600">
          Loading Products...
        </h2>

      ) : error ? (

        <h2 className="text-center text-red-500">
          {error}
        </h2>

      ) : Products.length === 0 ? (

        <h2 className="text-center">
          No Products Found!
        </h2>

      ) : (

        /* Product Grid */

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">

          {Products.map((product, index) => (

            <div
              key={product.id || index}
              className="border rounded-xl shadow-md p-4 hover:shadow-xl transition duration-300"
            >

              {/* Product Image */}

              <img
                src={
                  product.thumbnail ||
                  product.image ||
                  product.images?.[0] ||
                  "https://placehold.co/300x300?text=No+Image"
                }
                alt={product.title || product.name || "Product"}
                className="w-full h-48 object-contain"
              />

              {/* Product Name */}

              <h2 className="text-lg font-bold mt-3">
                {product.title || product.name}
              </h2>

              {/* Product Price */}

              <p className="text-green-600 font-bold mt-2">
                Price: ${product.price}
              </p>

              {/* Product Description */}

              <p className="text-gray-600 text-sm mt-2 line-clamp-3">
                {product.description}
              </p>

              {/* Product Rating */}

              {product.rating && (
                <p className="text-yellow-500 mt-2">
                  ⭐ {typeof product.rating === "object"
                    ? product.rating.rate
                    : product.rating}
                </p>
              )}

              {/* Buy Button */}

              <button
                className="bg-cyan-600 text-white px-4 py-2 rounded-lg mt-4 w-full hover:bg-cyan-700"
                onClick={() => alert("Product added: " + (product.title || product.name))}
              >
                Buy Now
              </button>

            </div>

          ))}

        </div>

      )}

    </>

  );

}

export default Shop;
