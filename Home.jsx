import HeroSection from "../components/HeroSection";
import ProductGrid from "../components/ProductGrid";
import Footer from "../components/Footer";

import { useSelector } from "react-redux";

function Home() {

  const products = useSelector(
    (state) => state.products.items
  );

  return (
    <>
      <HeroSection />

      <h2 className="section-title">
        Featured Products
      </h2>

      <ProductGrid products={products} />

      <Footer />
    </>
  );
}

export default Home;