// import productImage from "../assets/Images/5.png";
import Btn from "../common/btn.jsx";
import { Product } from "../Data/products.jsx";

function Home() {
  console.log(Product);
  return (
    <>
      <div>
        <h1>Hi I am Ramsha</h1>
        <p>Welcome to my website! I am learning React and web development.</p>
        <Btn value="Read More" />
      </div>

      <section className="productSection">
        <h2>Our Products</h2>

        <div className="ProductMid">
          {Product[0].map((obj, index) => (
            <ProductCard data={obj}  key={obj.id} />
          ))}


          
          {/* <ProductCard/>
                    <ProductCard/>
                    <ProductCard/>
                    <ProductCard/>
                    <ProductCard/> */}
          {/* <img src={productImage} alt="Product" /> */}

          {/* <div className="productItems">
                        <img src="./Images/2.png" alt="Product" />
                        <h3>Women's Floral Dress</h3>
                        <p>₹4299</p>
                        <button className="cart-btn">Add To Cart</button>
                    </div>

                    <div className="productItems">
                        <img src="./Images/3.png" alt="Product" />
                        <h3>Classic Leather Watch</h3>
                        <p>₹2599</p>
                        <button className="cart-btn">Add To Cart</button>
                    </div>

            
                    <div className="productItems">
                        <img src="./Images/4.png" alt="Product" />
                        <h3>Leather Boots</h3>
                        <p>₹1799</p>
                        <button className="cart-btn">Add To Cart</button>
                    </div> */}
        </div>
      </section>
    </>
  );
}

export default Home;

// function ProductCard({data}) {

//   return (
//     <div className="productItems">
//       <img src={data.thumbnail} alt="Product image" />
//       <h3>{data.title}</h3>
//       <p>{data.price}</p>
//       {/* <button className="cart-btn">Add To Cart</button> */}
//       <Btn value={"Add to Cart"} color="Blue" />
//     </div>
//   );
// }


function ProductCard({ data }) {
  return (
    <div className="productItems">
      <img src={data.thumbnail} alt="Product image" />
      <h3>{data.title}</h3>
      <p>₹{data.price}</p>
      <Btn value="Add to Cart" color="Blue" />
    </div>
  );
}
