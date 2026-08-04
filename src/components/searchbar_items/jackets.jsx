import { Box } from "@mui/material";
import axios from "axios";
import { useEffect } from "react";
import Logo from "../logo";
import Searchbar from "../searchbar";
import Footer from "../footer";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Jacket() {
  const navigate = useNavigate();
  useEffect(() => {
    fetchJackets();
  }, []);
  const [jacket, setJacket] = useState([]);

  async function fetchJackets() {
    const response = await axios.get(
      "https://kicks-backend-production.vercel.app/jackets",
    );
    setJacket(response.data.jacket);
  }

  function HandleAddToCart({ productId }) {
    navigate(`/productdescription/${productId}`);
  }

  return (
    <Box>
      <Logo />
      <Searchbar />
      <section className="card">
        {jacket &&
          jacket.map((jacket) => {
            return (
              <div className="main" key={jacket.id}>
                <div className="imageWrapper">
                  <a href="#">
                    <img src={jacket.image} alt="product-image" />
                  </a>
                </div>
                <div className="description-details">
                  <p className="product-name">{jacket.productName}</p>
                  <p className="description">{jacket.description}</p>
                  <p className="description">{jacket.gender}</p>
                </div>
                <div className="purchase">
                  <p className="purchase-price">Ksh.{jacket.price}</p>
                  <button
                    className="purchase-button"
                    onClick={(e) => {
                      e.preventDefault;
                      HandleAddToCart({
                        productId: jacket.id,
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

      <Footer></Footer>
    </Box>
  );
}

export default Jacket;
