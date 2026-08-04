import Logo from "../components/logo";
import phoneNumber from "../userStore/phoneNumberStore";
import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { ToastContainer, toast } from "react-toastify";
import { Card } from "@mui/material";
import axios, { isAxiosError } from "axios";
import { HalfCircleSpinner } from "react-epic-spinners";
import "./viewpurchasedproducts.css";
import { useNavigate } from "react-router-dom";
import { Typography } from "@mui/material";

function ViewPurchesdProducts() {
  const [load, setLoad] = useState(false);
  const navigate = useNavigate();
  const setPhonNo = phoneNumber((state) => {
    return state.setPhoneNumber;
  });
  const [clear, setClear] = useState(false);

  const PNo = phoneNumber((state) => {
    return state.phone;
  });

  const [viewProd, setViewProd] = useState();
  const [fetchPurchased, setFetchPurchased] = useState(false);

  const { isLoading } = useQuery({
    queryKey: ["fetchpurchasedproduct"],
    queryFn: async () => {
      const payload = { PhoneNumber: PNo };
      const response = await axios.post(
        "https://kicks-backend-production.vercel.app/fetchpurchasedproducts",
        payload,
      );
      const purchasedProduct = response.data[0];
      if (purchasedProduct.length === 0) {
        toast("could not find any purchased product", {
          position: "top-center",
          type: "error",
        });
      }
      setViewProd(purchasedProduct);
      return response.data;
    },
    onError: () => {
      toast("error", {
        position: "top-center",
        type: "error",
      });
    },
    onSettled: () => {
      setFetchPurchased(false);
    },
    enabled: fetchPurchased,
  });

  useEffect(() => {
    const { type } = window.performance.navigation;
    if (type) {
      setFetchPurchased(true);
    }
  }, []);

  useQuery({
    queryKey: ["clearing"],
    queryFn: async () => {
      const PhoneNumber = PNo;
      const response = await axios.post(
        "https://kicks-backend-production.vercel.app/clearhistory",
        { PhoneNumber },
      );
      return response.status;
    },
    onSettled: () => {
      setClear(false);
    },
    onSuccess: () => {
      toast("Cleared successfully", {
        position: "top-center",
        type: "success",
      });
      setViewProd("");
    },
    onError: (e) => {
      if (axios.isAxiosError(error)) {
        toast(e.response.data.message, {
          position: "top-center",
          type: "error",
        });
      } else {
        toast("Something Went Wrong", {
          position: "top-center",
          type: "error",
        });
      }
    },

    enabled: clear,
  });

  function handleClearHistory() {
    setClear(true);
  }

  return (
    <div>
      <Logo />
      {toast && <ToastContainer></ToastContainer>}
      <div className="clearHistory">
        <button
          onClick={(e) => {
            e.preventDefault();
            handleClearHistory();
          }}
        >
          Clear History
        </button>
      </div>
      <div className="View">
        <button
          onClick={(e) => {
            e.preventDefault();
            setFetchPurchased(true);
          }}
        >
          View Purchased Products
        </button>
      </div>

      <div className="purchased_main_div">
        {viewProd &&
          viewProd.map((productPrchased) => {
            return (
              <Card
                className="purchased_product_main_div"
                key={productPrchased.acquiredId}
              >
                <div className="purchasedImageWrapper">
                  <img
                    src={productPrchased.purchasedId.image}
                    alt="product-image"
                  />
                </div>
                <div className="purchased-description-details">
                  <p className="purchased-product-name">
                    {productPrchased.purchasedId.productName}
                  </p>
                  <p className="purchased-description">
                    {productPrchased.purchasedId.description}
                  </p>
                  <p className="purchased-description">
                    {productPrchased.purchasedId.gender}
                  </p>
                </div>
                <div className="purchased">
                  <p className="purchased-price">
                    Ksh.{productPrchased.purchasedId.price}
                  </p>
                </div>
              </Card>
            );
          })}
        <div className="loading">
          {isLoading && <HalfCircleSpinner color="#ff00c3" />}
        </div>
      </div>
    </div>
  );
}

export default ViewPurchesdProducts;
