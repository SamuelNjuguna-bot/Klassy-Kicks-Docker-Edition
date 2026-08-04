import { useNavigate } from "react-router-dom";
import createUser from "../src/userStore/userStore";
import { useEffect } from "react";
function PrivateRoutes({ children }) {
  const navigate = useNavigate();
  const auth = createUser((state) => {
    return state.user;
  });
  useEffect(() => {
    if (!auth) {
      navigate("/login");
    }
  }, [auth]);

  return <div>{children}</div>;
}

export default PrivateRoutes;
