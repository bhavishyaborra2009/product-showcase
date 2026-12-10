import Greeting from "./components/Greeting";
import ProductCard from "./components/ProductCard";

export default function Page() {
  return (
    <main className="store">
      <h1>My Product Store</h1>

      <Greeting name="Shopper" />

      <div className="cards">
        <ProductCard title="Mechanical Keyboard" price={89.99} inStock={true} />
        <ProductCard title="Wireless Mouse" price={34.5} inStock={false} />
      </div>
    </main>
  );
}
