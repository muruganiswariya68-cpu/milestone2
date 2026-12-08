import { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function loadStore() {
      try {
        setLoading(true);
        setError("");
        const [productResponse, categoryResponse] = await Promise.all([
          fetch("https://fakestoreapi.com/products"),
          fetch("https://fakestoreapi.com/products/categories")
        ]);
        if (!productResponse.ok || !categoryResponse.ok) throw new Error("The store could not be reached.");
        const productData = await productResponse.json();
        const categoryData = await categoryResponse.json();
        if (active) {
          setProducts(productData);
          setCategories(categoryData);
        }
      } catch (err) {
        if (active) setError(err.message || "Something went wrong. Please try again.");
      } finally {
        if (active) setLoading(false);
      }
    }
    loadStore();
    return () => { active = false; };
  }, []);

  const visibleProducts = useMemo(() => {
    let result = products.filter((product) =>
      (category === "all" || product.category === category) &&
      product.title.toLowerCase().includes(search.toLowerCase())
    );
    if (sort === "low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "high") result = [...result].sort((a, b) => b.price - a.price);
    return result;
  }, [products, category, search, sort]);

  return (
    <div className="container page">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">THE EVERYDAY EDIT · 2026</p>
          <h1>Find your next<br /><em>favourite thing.</em></h1>
          <p className="hero-description">Thoughtful picks for your everyday life. Explore our collection and find something you love.</p>
          <a href="#products" className="button button-dark hero-button">Explore collection <span>↘</span></a>
        </div>
        <div className="hero-art">
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          <div className="hero-sticker">GOOD<br />FINDS<br /><b>ONLY ✳</b></div>
          <div className="hero-caption">A little something<br />for every day.</div>
        </div>
      </section>

      <section className="catalog" id="products">
        <div className="section-heading">
          <div><p className="eyebrow">CURATED FOR YOU</p><h2>Shop the collection<span>.</span></h2></div>
          <p className="result-count">{products.length ? `${visibleProducts.length} items` : "Discover something new"}</p>
        </div>
        <div className="filters">
          <label className="search-box"><span>⌕</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." /></label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category">
            <option value="all">All categories</option>
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
            <option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
          </select>
        </div>
        {loading && <Loader />}
        {error && <div className="error-box"><p>{error}</p><button className="button button-dark" onClick={() => window.location.reload()}>Try again</button></div>}
        {!loading && !error && visibleProducts.length === 0 && <div className="status">No products found. Try another search.</div>}
        {!loading && !error && <div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>}
      </section>
    </div>
  );
}