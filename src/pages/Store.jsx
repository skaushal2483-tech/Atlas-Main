import { useEffect, useState, lazy, Suspense } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import Sidebar from "../components/shared/Sidebar";
import PageHeader from "../components/shared/PageHeader";
import StoreBanner from "../components/store/StoreBanner";
import StoreSearch from "../components/store/StoreSearch";
import StoreFilters from "../components/store/StoreFilters";
import ProductGrid from "../components/store/ProductGrid";
import Pagination from "../components/shared/Pagination";

const ProductModal = lazy(
  () => import("../components/store/ProductModal")
);

import "../styles/store/Store.css";

function Store() {
  const [products, setProducts] = useState([]);
  const [input, setInput] = useState("");
  const [category, setCategory] = useState("All Products");
  const [priceRange, setPriceRange] = useState("All Prices");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 9;

  const navigate = useNavigate();

  // Redux cart state
  const cart = useSelector((state) => state.cart.items);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  useEffect(() => {
    fetch("http://localhost:3001/products")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
        setError("Unable to load products. Please try again.");
        setLoading(false);
      });
  }, []);

  function resetFilters() {
    setCategory("All Products");
    setPriceRange("All Prices");
    setInput("");
  }

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(input.toLowerCase());

    const matchesCategory =
      category === "All Products" || product.category === category;

    let matchesPrice = true;

    if (priceRange === "Under ₹500") {
      matchesPrice = product.price < 500;
    } else if (priceRange === "₹500 - ₹1,000") {
      matchesPrice = product.price >= 500 && product.price <= 1000;
    } else if (priceRange === "₹1,000 - ₹2,500") {
      matchesPrice = product.price > 1000 && product.price <= 2500;
    } else if (priceRange === "Above ₹2,500") {
      matchesPrice = product.price > 2500;
    }

    return matchesSearch && matchesCategory && matchesPrice;
  });

  // Calculate pagination
  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [input, category, priceRange]);

  return (
    <div className="store-page">
      <Sidebar />

      <main className="store-main">
        <PageHeader
          eyebrow="THE ATLAS COLLECTION"
          title="The"
          highlight="Store."
          description={
            <>
              Gear up, fuel your ambition, and take your fitness journey
              <br className="page-header-desktop-break" />
              to the next level.
            </>
          }
        />

        <StoreBanner productCount={filteredProducts.length} />

        <section className="store-products-section">
          <div className="store-products-heading">
            <div>
              <span>EXPLORE OUR COLLECTION</span>
              <h2>Find Your Essentials</h2>
            </div>

            <button
              className="store-cart-button"
              onClick={() => navigate("/cart")}
            >
              <span className="store-cart-icon">🛒</span>

              {cartCount > 0 && (
                <span className="store-cart-count">{cartCount}</span>
              )}
            </button>
          </div>

          <div className="store-toolbar">
            <StoreSearch input={input} setInput={setInput} />

            <StoreFilters
              category={category}
              setCategory={setCategory}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              resetFilters={resetFilters}
            />
          </div>

          {loading ? (
            <div className="store-empty">
              <h3>Loading products...</h3>
            </div>
          ) : error ? (
            <div className="store-empty">
              <h3>{error}</h3>
            </div>
          ) : (
            <>
              <ProductGrid
                products={currentProducts}
                onProductClick={setSelectedProduct}
              />

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </>
          )}
        </section>

        {selectedProduct && (
          <Suspense>
            <ProductModal
              product={selectedProduct}
              onClose={() => setSelectedProduct(null)}
            />
          </Suspense>
        )}
      </main>
    </div>
  );
}

export default Store;