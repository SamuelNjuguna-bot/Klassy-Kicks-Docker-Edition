import { Box } from "@mui/material";
import axios from "axios";
import { useEffect } from "react";
import Logo from "../logo";
import Searchbar from "../searchbar";
import Footer from "../footer";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Shirt() {
  useEffect(() => {
    fetchShirts();
  }, []);
  const [shirt, setShirt] = useState([]);
  const navigate = useNavigate();
  async function fetchShirts() {
    const response = await axios.get(
      "https://kicks-backend-production.vercel.app/shirts",
    );
    setShirt(response.data.shirt);
  }
  function HandleAddToCart({ productId }) {
    navigate(`/productdescription/${productId}`);
  }
  return (
    <Box>
      <Logo />
      <Searchbar />
      <section className="card">
        {shirt &&
          shirt.map((shirt) => {
            return (
              <div className="main" key={shirt.id}>
                <div className="imageWrapper">
                  <a href="#">
                    <img src={shirt.image} alt="product-image" />
                  </a>
                </div>
                <div className="description-details">
                  <p className="product-name">{shirt.productName}</p>
                  <p className="description">{shirt.description}</p>
                  <p className="description">{shirt.gender}</p>
                </div>
                <div className="purchase">
                  <p className="purchase-price">Ksh.{shirt.price}</p>
                  <button
                    className="purchase-button"
                    onClick={(e) => {
                      e.preventDefault;
                      HandleAddToCart({
                        productId: shirt.id,
                      });
                    }}
                  >
                    Add To Cart
                  </button>
                  \{" "}
                </div>
              </div>
            );
          })}
      </section>

      <Footer></Footer>
    </Box>
  );
}

export default Shirt;
