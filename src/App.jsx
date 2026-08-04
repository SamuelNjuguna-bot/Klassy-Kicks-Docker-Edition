import Homepage from "./Pages/Homepage";
import { Route, Routes } from "react-router-dom";
import SignUp from "./Authentication/signUp";
import Login from "./Authentication/Login";
import MyCartItems from "./Pages/myCartItems";
import ViewProducts from "./Pages/ViewProducts";
import BasicSelect from "./Admin/updoadProduct";
import Men from "./components/searchbar_items/men";
import Women from "./components/searchbar_items/women";
import Jacket from "./components/searchbar_items/jackets";
import Shirt from "./components/searchbar_items/shirts";
import SearchIcon from "./components/searchbar_items/SearchIcon";
import PrivateRoutes from "../ProtectedRoutes/PrivateRoute";
import ProductDetails from "./Pages/ProductDetails";
import ForgotPassword from "./Authentication/ForgotPassword";
import AdminsPage from "./Admin/AdminsPage";
import ViewPurchesdProducts from "./Pages/viewPurchesdProducts";
function App() {
  return (
    <>
      <Routes>
        <Route
          path="productdescription/:id"
          element={
            <PrivateRoutes>
              <ProductDetails />
            </PrivateRoutes>
          }
        >
          Product Description
        </Route>
        <Route
          path="viewpurchasedproducts"
          element={
            <PrivateRoutes>
              <ViewPurchesdProducts />
            </PrivateRoutes>
          }
        >
          purchased products
        </Route>
        <Route path="/" element={<Homepage />}>
          Homepage
        </Route>
        <Route path="/signup" element={<SignUp />}>
          Sign Up
        </Route>
        <Route path="/login" element={<Login />}>
          Login
        </Route>
        <Route path="/kicks@_jamoo_admin" element={<AdminsPage />}>
          Admin
        </Route>
        <Route path="/forgotpassword" element={<ForgotPassword />}>
          Forgot Passowrd
        </Route>
        <Route path="/viewproducts" element={<ViewProducts />}>
          View Products
        </Route>
        <Route path="/uploadproduct" element={<BasicSelect />}>
          Upload Product
        </Route>
        <Route path="/men" element={<Men />}>
          Men
        </Route>
        <Route path="/women" element={<Women />}>
          Women
        </Route>
        <Route path="/jackets" element={<Jacket />}>
          Jackets
        </Route>
        <Route path="/shirts" element={<Shirt />}>
          Jackets
        </Route>
        <Route path="/searchitem" element={<SearchIcon />}>
          Search Item
        </Route>
        <Route path="mycart/:id/:total" element={<MyCartItems />}>
          My Cart Items
        </Route>
      </Routes>
    </>
  );
}

export default App;
