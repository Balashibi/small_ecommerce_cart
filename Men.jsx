import { useSelector } from "react-redux";
import ProductGrid from "../components/ProductGrid";
import CategoryBanner from "../components/CategoryBanner";

function Men() {

  const products = useSelector(
    (state) => state.products.items
  );

  const menProducts = products.filter(
    (product) => product.category === "Men"
  );

  return (
    <>
      <CategoryBanner title="Men Collection" />

      <ProductGrid products={menProducts} />
    </>
  );
}

export default Men;