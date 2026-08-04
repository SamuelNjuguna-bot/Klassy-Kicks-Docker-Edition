import { Button, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";
import "./Searchbar.css";
import { useEffect, useState } from "react";
import { PiShoppingCartLight } from "react-icons/pi";
import { FaSearch } from "react-icons/fa";
import axios from "axios";
import useSearchStore from "../data/searchStore";
import createUser from "../userStore/userStore";
import { toast, ToastContainer } from "react-toastify";

function Searchbar() {
  const [isOpen, setIsOpen] = useState(true);
  const [searchItem, setSearchItem] = useState("");
  const logOutUser = createUser((state) => {
    return state.removeUserId;
  });
  const logOut = createUser((state) => {
    return state.removeUser;
  });

  const isUserId = createUser((state) => {
    return state.user;
  });
  const navigate = useNavigate();

  const newSearchData = useSearchStore((state) => {
    return state.setSearchItem;
  });

  function handletoggle() {
    setIsOpen(!isOpen);
  }
  async function handleSearch() {
    const response = await axios.get(
      `https://kicks-backend-production.vercel.app/search/${searchItem}`,
    );
    if (response.status === 204) {
      toast("Your search item is not found !", {
        position: "top-center",
        type: "error",
      });
    } else {
      newSearchData(response.data.item);
      navigate(`/searchitem`);
    }
  }
  function handlemen() {
    navigate("/men");
  }
  function handlewomen() {
    navigate("/women");
  }

  function handleshirts() {
    navigate("/shirts");
  }
  function handlejackets() {
    navigate("/jackets");
  }
  function handleSignup() {
    navigate("/signup");
  }
  function handleLogin() {
    navigate("/login");
  }
  const userId = createUser((state) => {
    return state.userId;
  });

  function handleMyCart() {
    if (isUserId === null) {
      navigate("/login");
    } else {
      navigate(`/mycart/${userId}/${1}`);
    }
  }

  function handleLogut() {
    logOut();
    logOutUser();
    navigate("/");
  }
  return (
    <Stack>
      {toast && <ToastContainer />}
      <div className="search-div">
        <input
          type="text"
          className="search"
          onChange={(e) => {
            setSearchItem(e.target.value);
          }}
          onKeyDown={(e) => {
            e.key === "Enter" ? handleSearch() : null;
          }}
          placeholder="🔍 search"
        />
        <button onClick={handleSearch} className="search">
          <FaSearch className="searchButton" />
        </button>
      </div>
      <div className="mainNav">
        <div className="auth">
          <div className="auth-button">
            <Button
              onClick={handleSignup}
              style={{ color: "white", fontSize: "1rem", fontFamily: "serif" }}
            >
              Join Us
            </Button>
          </div>

          <div className="auth-button">
            <Button
              onClick={handleLogin}
              style={{ color: "white", fontFamily: "serif" }}
            >
              Sign In
            </Button>
          </div>
          <div className="moreFlex">
            <div className="moreflex-btn">
              <Button
                onClick={handleMyCart}
                style={{ color: "white", fontFamily: "serif" }}
              >
                <PiShoppingCartLight fontWeight="900" />
              </Button>
            </div>

            <div className="moreflex-btn">
              <Button
                onClick={handleLogut}
                style={{ color: "white", fontFamily: "serif" }}
              >
                Log Out
              </Button>
            </div>
          </div>
        </div>

        <ul>
          <button onClick={handlemen}>
            <li>Men </li>
          </button>
          <button onClick={handlewomen}>
            <li>Women </li>
          </button>
          <button onClick={handlejackets}>
            <li>Jackets</li>
          </button>
          <button onClick={handleshirts}>
            <li>Shirts</li>
          </button>
        </ul>
        <div
          className="hamburger-menu"
          onClick={() => {
            handletoggle();
          }}
        >
          <Hamburger />
        </div>
      </div>
      <div className={isOpen ? "" : "show"}>
        <div className={isOpen ? "blank" : "nav-links"}>
          <Button
            onClick={handlemen}
            style={{ color: "#ff1493", fontFamily: "serif" }}
          >
            men
          </Button>
        </div>
        <div className={isOpen ? "blank" : "nav-links"}>
          <Button
            onClick={handlewomen}
            style={{ color: "#ff1493", fontFamily: "serif" }}
          >
            Women
          </Button>
        </div>
        <div className={isOpen ? "blank" : "nav-links"}>
          <Button
            onClick={handlejackets}
            style={{ color: "#ff1493", fontFamily: "serif" }}
          >
            Jackets
          </Button>
        </div>
        <div className={isOpen ? "blank" : "nav-links"}>
          <Button
            onClick={handleshirts}
            style={{ color: "#ff1493", fontFamily: "serif" }}
          >
            Shirts
          </Button>
        </div>
        <div className={isOpen ? "blank" : "nav-links"}>
          {" "}
          <Button
            onClick={handleMyCart}
            style={{ color: "#ff1493", fontFamily: "serif" }}
          >
            My Cart
          </Button>
        </div>
        <div className={isOpen ? "blank" : "nav-links"}>
          {" "}
          <Button
            onClick={handleLogut}
            style={{ color: "#ff1493", fontFamily: "serif" }}
          >
            LogOut
          </Button>
        </div>
      </div>
    </Stack>
  );
}

export default Searchbar;

function Hamburger() {
  return (
    <div className="hamburger">
      <div className="burger hamburger1"></div>
      <div className=" burger hamburger2"></div>
      <div className=" burger hamburger3"></div>
    </div>
  );
}
