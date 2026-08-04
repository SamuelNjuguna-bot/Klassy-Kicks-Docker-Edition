import Logo from "../components/logo";
import Footer from "../components/footer";
import { Stack } from "@mui/material";
import Searchbar from "../components/searchbar";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./AllProducts.css";
// test
function ViewProducts() {
  const navigate = useNavigate();
  const { data } = useQuery({
    queryKey: ["fetch_data"],
    queryFn: async () => {
      const response = await axios.get(
        "https://kicks-backend-production.vercel.app/viewproducts",
      );
      return response.data[0];
    },
  });

  function HandleAddToCart({ productId }) {
    navigate(`/productdescription/${productId}`);
  }

  return (
    <Stack>
      <Logo />
      <Searchbar />
      <section className="card">
        {data &&
          data.map((shoe) => {
            return (
              <div className="main" key={shoe.id}>
                <div className="imageWrapper">
                  <a href="#">
                    <img src={shoe.image} alt="product-image" />
                  </a>
                </div>
                <div className="description-details">
                  <p className="product-name">{shoe.productName}</p>
                  <p className="description">{shoe.description}</p>
                  <p className="description">{shoe.gender}</p>
                </div>
                <div className="purchase">
                  <p className="purchase-price">Ksh.{shoe.price}</p>
                  <button
                    className="purchase-button"
                    onClick={(e) => {
                      e.preventDefault;
                      HandleAddToCart({
                        productId: shoe.id,
                      });
                    }}
                  >
                    Add To Cart
                  </button>
                </div>
              </div>
            );
          })}
      </section>
      <Footer />
    </Stack>
  );
}

export default ViewProducts;
