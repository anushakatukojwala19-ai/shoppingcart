import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Product from "./pages/Product";
import Header from "./components/Header";

/* Protect routes */
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
};

/* Layout for authenticated pages with Header */
const PrivateLayout = ({ children }) => {
  return (
    <>
      <Header />
      {children}
    </>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default route */}
        <Route
          path="/"
          element={
            localStorage.getItem("token")
              ? <Navigate to="/products" />
              : <Navigate to="/login" />
          }
        />

        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes */}
        <Route
          path="/products"
          element={
            <PrivateRoute>
              <PrivateLayout>
                <Product />
              </PrivateLayout>
            </PrivateRoute>
          }
        />

        {/* Add more protected pages here */}
        {/* Example: Admin-only */}
        {/* 
        <Route
          path="/admin"
          element={
            <PrivateRoute>
              <PrivateLayout>
                <AdminPage />
              </PrivateLayout>
            </PrivateRoute>
          }
        />
        */}

        {/* Catch all - redirect unknown routes */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>
  );
}
