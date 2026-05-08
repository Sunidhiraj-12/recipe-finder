import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "./Navbar";
import Footer from "./Footer";

const ProtectedRoute = () => {
  const { isAuthenticated } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <div className="m-0 fixed top-0 left-0 right-0">
        <Navbar />
      </div>
      <div className="mt-20">
        <Outlet />
      </div>
      <Footer />
    </>
  );
};

export default ProtectedRoute;
