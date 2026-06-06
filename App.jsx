import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Men from "./pages/Men";
import Women from "./pages/Women";
import Kids from "./pages/Kids";
import CartPage from "./pages/CartPage";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/men"
          element={<Men />}
        />

        <Route
          path="/women"
          element={<Women />}
        />

        <Route
          path="/kids"
          element={<Kids />}
        />

        <Route
          path="/cart"
          element={<CartPage />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;