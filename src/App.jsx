import React from "react";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";

// Layout
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages principales
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Success from "./pages/Success";
import Cancel from "./pages/Cancel";
import VendorProfile from "./pages/vendor/VendorProfile";

// Seller CRUD produits
import ProductCreate from "./pages/seller/ProductCreate";
import ProductList from "./pages/seller/ProductList";
import ProductEdit from "./pages/seller/ProductEdit";

// Seller CRUD catégories
import CategoryDashboard from "./pages/seller/CategoryDashboard";
import CategoryCreate from "./pages/seller/CategoryCreate";
import CategoryEdit from "./pages/seller/CategoryEdit";

// Espace vendeur
import SellerDashboard from "./pages/vendor/SellerDashboard";
import RegisterVendor from "./pages/vendor/Register";
import LoginVendor from "./pages/vendor/Login";

// Middleware
import VendorRoute from "./middleware/VendorRoute";

//admin
import AdminLogin from "./pages/admin/AdminLogin";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminCategories from "./pages/admin/AdminCategories";
import AdminVendors from "./pages/admin/AdminVendors";
import AdminOrders from "./pages/admin/AdminOrders";

// Layout commun
function MainLayout() {
  return (
    <>
      <Navbar />
      <div className="content">
        <Outlet />
      </div>
      <Footer />
    </>
  );
}

// ----- ROUTES -----
const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/products", element: <Products /> },
      { path: "/cart", element: <Cart /> },
      { path: "/success", element: <Success /> },
      { path: "/cancel", element: <Cancel /> },

      /** ----- SELLER SECURISE ----- */
      {
        path: "/seller/dashboard",
        element: (
          <VendorRoute>
            <SellerDashboard />
          </VendorRoute>
        ),
      },

      {
        path: "/seller/products",
        element: (
          <VendorRoute>
            <ProductList />
          </VendorRoute>
        ),
      },
      {
        path: "/seller/product/create",
        element: (
          <VendorRoute>
            <ProductCreate />
          </VendorRoute>
        ),
      },
      {
        path: "/seller/product/:id/edit",
        element: (
          <VendorRoute>
            <ProductEdit />
          </VendorRoute>
        ),
      },
      {
        path: "/seller",
        element: (
          <VendorRoute>
            <SellerDashboard />
          </VendorRoute>
        ),
     },

      /** ----- CATEGORIES ----- */
      {
        path: "/seller/categories",
        element: (
          <VendorRoute>
            <CategoryDashboard />
          </VendorRoute>
        ),
      },
      {
        path: "/seller/categories/create",
        element: (
          <VendorRoute>
            <CategoryCreate />
          </VendorRoute>
        ),
      },
      {
        path: "/seller/categories/:id/edit",
        element: (
          <VendorRoute>
            <CategoryEdit />
          </VendorRoute>
        ),
      },
      {
  path: "/vendor/profile",
  element: (
    <VendorRoute>
      <VendorProfile />
    </VendorRoute>
  ),
},

/** ----- AUTH admin ----- */

// Auth Admin
{ path: "/admin/login", element: <AdminLogin /> },

{
  path: "/admin",
  element: <AdminLayout />,
  children: [
    { path: "dashboard", element: <AdminDashboard /> },
    { path: "products", element: <AdminProducts /> },
    { path: "categories", element: <AdminCategories /> },
    { path: "vendors", element: <AdminVendors /> },
    { path: "orders", element: <AdminOrders /> },
    { index: true, element: <AdminDashboard /> }
  ],
},
      /** ----- AUTH VENDEUR ----- */
      { path: "/vendor/register", element: <RegisterVendor /> },
      { path: "/vendor/login", element: <LoginVendor /> },
    ],
  },

  // 404
  {
    path: "*",
    element: (
      <div className="container text-center mt-5">
        <h1>404</h1>
        <p>Page introuvable</p>
      </div>
    ),
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}



