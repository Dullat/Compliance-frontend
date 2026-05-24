import { useEffect } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const LogoutPage = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const loggingout = async () => {
      await logout();
      toast.success("Logout successfull");
      navigate("/");
    };

    loggingout();
  }, []);

  return <div>Logging out....</div>;
};

export default LogoutPage;
