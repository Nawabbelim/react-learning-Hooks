import { Routes, Route } from "react-router";
import Home from "./assets/components/Pages/Home.jsx";
import UseState from "./assets/components/Pages/UseState.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/usestate" element={<UseState />} />
    </Routes>
  );
}
