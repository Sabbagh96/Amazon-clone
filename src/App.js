import React from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Outlet,
  Route,
  RouterProvider,
  ScrollRestoration,
} from "react-router-dom";
import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Signin from "./pages/Signin";
import Registration from "./pages/Registration";
import Checkout from "./pages/Checkout";
import ProductDetails from "./pages/ProductDetails";
import Favorites from "./pages/Favorites";
import AuthSync from "./components/auth/AuthSync";
import { productDetails, productsData } from "./api/api";

const Layout = () => {
  return (
    <div>
      <AuthSync />
      <Header />
      <ScrollRestoration />
      <Outlet />
      <Footer />
    </div>
  );
};

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route path="/" element={<Layout />}>
          {/* Search only changes ?q=; the catalogue is static, so skip the
              refetch on every keystroke and let the grid filter locally. */}
          <Route
            index
            element={<Home />}
            loader={productsData}
            shouldRevalidate={({ currentUrl, nextUrl }) =>
              currentUrl.pathname !== nextUrl.pathname
            }
          ></Route>
          <Route path="/cart" element={<Cart />}></Route>
          <Route path="/favorites" element={<Favorites />}></Route>
          <Route path="/product/:productId" element={<ProductDetails />} loader={productDetails}></Route>
        </Route>
        <Route path="/signin" element={<Signin />}></Route>
        <Route path="/registration" element={<Registration />}></Route>
        <Route path="/checkout" element={<Checkout />}></Route>
      </Route>
    )
  );
  return (
    <div className="font-bodyFont bg-gray-100">
      <RouterProvider router={router}></RouterProvider>
    </div>
  );
}

export default App;
