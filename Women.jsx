import { useSelector } from "react-redux";
import ProductGrid from "../components/ProductGrid";
import CategoryBanner from "../components/CategoryBanner";

function Women() {

  const products = useSelector(
    (state) => state.products.items
  );

  const womenProducts = products.filter(
    (product) => product.category === "Women"
  );

  return (
    <>
      <CategoryBanner title="Women Collection" />

      <ProductGrid products={womenProducts} />
    </>
  );
}

export default Women;