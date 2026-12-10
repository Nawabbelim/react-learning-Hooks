import { Routes, Route } from "react-router";
import Home from "./assets/components/Pages/Home.jsx";
import UseState from "./assets/components/Pages/UseState.jsx";
import FAQ from "./assets/components/Pages/FAQ.jsx";
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/usestate" element={<UseState />} />
       <Route path="/faq" element={<FAQ/>} />
    </Routes>
 
  );
}
