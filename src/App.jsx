import { Routes, Route } from "react-router";
import Home from "./assets/components/Pages/Home.jsx";
import UseState from "./assets/components/Pages/UseState.jsx";
import FAQ from "./assets/components/Pages/FAQ.jsx";
import Contact from "./assets/components/Pages/Contact.jsx";
import Products from "./assets/components/Pages/Products.jsx";
import Login from "./assets/components/Pages/login.jsx";
import RootLayout from "./assets/components/Pages/RootLayout.jsx";
import Errorpage from "./assets/components/Pages/Errorpage.jsx";
import ProductsDetail from "./assets/components/Pages/ProductsDetail.jsx";
export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/usestate" element={<UseState />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product" element={<Products />} />
        <Route path="*" element={<Errorpage />} />
        <Route path="/product/:id" element={<ProductsDetail />} />
      </Route>
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}
