import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import Home from "./pages/Home";
import Product from "./pages/Product";
import Contact from "./pages/Contact";
import About from "./pages/About";
import ProductDetail from "./pages/ProductDetail";
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route path="/" element={<Home />}>
            Home
          </Route>
          <Route path="/products" element={<Product />}>
            Product
          </Route>
          <Route path="/contact" element={<Contact />}>
            contact
          </Route>
          <Route path="/about" element={<About />}>
            about
          </Route>
          <Route path="/products/:id" element={<ProductDetail />}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
