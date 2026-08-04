import {
  Button,
  List,
  Typography,
  Card,
  Dialog,
  DialogTitle,
  DialogContent,
} from "@mui/material";
import { Fragment } from "react";
import Logo from "../components/logo";
import "./AdminsPage.css";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "../Pages/AllProducts.css";
function AdminsPage() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [product, setProducts] = useState([]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteId, setDeleteId] = useState("");
  const [fetchPurchase, setFetchPurchase] = useState(false);
  const [purchasedProduct, setPurchasedProduct] = useState();
  const [uplodedDialog, setUploadedDialog] = useState(false);
  const [purchasedProductDialog, setPurchasedProductsDialog] = useState(false);
  const [pLength, setLength] = useState(0);
  const [remove, setRemove] = useState(false);
  const [acquiredId, setAcquiredId] = useState("");
  const { data } = useQuery({
    queryKey: ["Fetching All Products"],
    queryFn: async () => {
      const products = await axios.get(
        "https://kicks-backend-production.vercel.app/getallproducts",
      );
      setProducts(products.data.product);
      setUploadedDialog(true);
      const data = products.data.product;
      return data;
    },
    enabled: isOpen,
    onSettled: () => {
      setIsOpen(false);
    },
  });

  const { isLoading } = useQuery({
    queryKey: ["fetchpurchasedproduct"],
    queryFn: async () => {
      const response = await axios.get(
        "https://kicks-backend-production.vercel.app/allpurchasedproducts",
      );
      const purchasedProduct = response.data[0];
      const length = purchasedProduct.length;
      setLength(length);
      setPurchasedProduct(purchasedProduct);
      setPurchasedProductsDialog(true);
      return response.data;
    },
    onError: () => {
      toast("error", {
        position: "top-center",
        type: "error",
      });
    },
    onSettled: () => {
      setFetchPurchase(false);
    },
    enabled: fetchPurchase,
  });

  useQuery({
    queryKey: ["remove_prod"],
    queryFn: async () => {
      const deleted = await axios.delete(
        `https://kicks-backend-production.vercel.app/deleteitem/${deleteId}`,
      );
      return deleted.status;
    },
    onSuccess: () => {
      toast("Cart Item Deleted Successfully", {
        position: "top-center",
      });
      setIsDeleting(false);
      window.location.reload(false);
    },
    onError: (error) => {
      setIsDeleting(false);
      if (axios.isAxiosError(error)) {
        toast(error.response.data.message, {
          position: "top-center",
          type: "error",
        });
      } else {
        toast("something went wrong please try again", {
          position: "top-center",
          type: "error",
        });
      }
    },
    enabled: isDeleting,
  });

  useQuery({
    queryKey: ["removeItem"],
    queryFn: async () => {
      const response = await axios.post(
        "https://kicks-backend-production.vercel.app/remove",
        {
          acquiredId,
        },
      );
      return response;
    },
    onSettled: () => {
      setRemove(false);
    },
    onSuccess: () => {
      toast("Cleared", {
        position: "top-center",
      });
    },
    onError(e) {
      if (axios.isAxiosError(e)) {
        toast(e.response.data.message, {
          type: "error",
          position: "top-center",
        });
      } else
        toast("An Error Ocuured", {
          position: "top-center",
          type: "error",
        });
    },
    enabled: remove,
  });

  function handleRemoveProduct(id) {
    setDeleteId(id);
    setIsDeleting(true);
  }
  function handlePurchasedProducts() {
    setPurchasedProduct(null);
    setFetchPurchase(true);
  }

  function handleCloseUplodedDialog() {
    setUploadedDialog(false);
  }
  function handleClosePurchasedProducts() {
    setPurchasedProductsDialog(false);
  }

  function handleFetchAllUploads() {
    setIsOpen(true);
  }

  function handleRemove(acqId) {
    setAcquiredId(acqId);
    setRemove(true);
  }
  return (
    <>
      <div className="admin-header">
        <Logo />
        <Card className="adminsNav">
          <Button
            onClick={(e) => {
              e.preventDefault;
              navigate("/uploadproduct");
            }}
            variant="contained"
          >
            Upload
          </Button>
          <Button
            variant="contained"
            onClick={(e) => {
              e.preventDefault;
              handleFetchAllUploads();
            }}
          >
            ViewGoods
          </Button>
          <Button
            variant="contained"
            onClick={(e) => {
              e.preventDefault;
              handlePurchasedProducts();
            }}
          >
            Purchased
          </Button>
        </Card>
        {toast && <ToastContainer>{toast}</ToastContainer>}
        <Dialog
          open={uplodedDialog}
          onClose={handleCloseUplodedDialog}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
          sx={{
            "& .MuiDialog-container": {
              "& .MuiPaper-root": {
                width: "100%",
                maxWidth: "800px",
                height: "100%",
                maxHeight: "800px",
              },
            },
          }}
        >
          <DialogTitle>Uploaded Products</DialogTitle>
          <DialogContent>
            <Button
              onClick={(e) => {
                e.preventDefault;
                handleCloseUplodedDialog();
              }}
            >
              Back
            </Button>
            {product ? (
              product.map((element, index) => {
                return (
                  <div key={index} className="uploaded_products_main_div">
                    {element.map((prod) => {
                      return (
                        <ul className="uploaded_products" key={prod.id}>
                          <div className="uploaded_products_image_div">
                            <img src={prod.image} alt={"products_img"} />
                          </div>
                          <div className="uploaded_products_product_title">
                            <p>{prod.productName}</p>
                          </div>
                          <button
                            className="uploaded_products_button"
                            onClick={(e) => {
                              e.preventDefault();
                              handleRemoveProduct(prod.id);
                            }}
                          >
                            Remove Item
                          </button>
                        </ul>
                      );
                    })}
                  </div>
                );
              })
            ) : (
              <Typography>No UPloaded Product</Typography>
            )}
          </DialogContent>
        </Dialog>
        <Dialog
          open={purchasedProductDialog}
          onClose={handleClosePurchasedProducts}
          sx={{
            "& .MuiDialog-container": {
              "& .MuiPaper-root": {
                width: "100%",
                maxWidth: "800px",
                height: "100%",
                maxHeight: "800px",
              },
            },
          }}
        >
          <DialogTitle>Purchased Products</DialogTitle>
          <DialogContent>
            <Button
              onClick={(e) => {
                e.preventDefault;
                handleClosePurchasedProducts();
              }}
            >
              Back
            </Button>
            {pLength > 0 ? (
              purchasedProduct &&
              purchasedProduct.map((product) => {
                return (
                  <div key={product.acquiredId} className="OrdersList">
                    <div className="product_purchased_image">
                      <img
                        src={product.purchasedId.image}
                        alt="product Image"
                      />
                      <p>ProductNaame: {product.purchasedId.productName}</p>
                    </div>
                    <h2>Phone No : {product.PhoneNumber}</h2>
                    <h2>Location Delivery: {product.Location}</h2>
                    <h2>Transaction :{product.TransactionString}</h2>
                    <h2>Amount: {product.Amount}</h2>
                    <button
                      className="uploaded_products_button"
                      onClick={(e) => {
                        e.preventDefault();
                        handleRemove(product.acquiredId);
                      }}
                    >
                      Remove Item
                    </button>
                  </div>
                );
              })
            ) : (
              <div>
                <h1>No Purchased Products</h1>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
}

export default AdminsPage;
