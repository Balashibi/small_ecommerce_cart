import { useSelector } from "react-redux";
import ProductGrid from "../components/ProductGrid";
import CategoryBanner from "../components/CategoryBanner";

function Kids() {

  const products = useSelector(
    (state) => state.products.items
  );

  const kidsProducts = products.filter(
    (product) => product.category === "Kids"
  );

  return (
    <>
      <CategoryBanner title="Kids Collection" />

      <ProductGrid products={kidsProducts} />
    </>
  );
}

export default Kids;