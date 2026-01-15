import { Navigate } from "react-router-dom";

export default function VendorRoute({ children }) {
  const vendor = localStorage.getItem("vendor_token");

  if (!vendor) {
    return <Navigate to="/vendor/login" replace />;
  }

  return children;
}
