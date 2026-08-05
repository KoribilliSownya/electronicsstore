import { useEffect, useState } from "react";
import api from "../services/api";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";

function Products() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts();
  }, []);

  async function getProducts() {
    try {
      const response = await api.get("/products");
      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  async function deleteProduct(id) {
    await api.delete(`/products/${id}`);

    setProducts(
      products.filter(
        (product) => product.id !== id
      )
    );
  }

  // Dynamic Categories
  const categories = [
    "All",
    ...new Set(
      products
        .map((product) => product.category)
        .filter(Boolean)
        .sort()
    ),
  ];

  // Search + Filter
  const filteredProducts = products.filter((product) => {

    const searchMatch =
      product.title
        .toLowerCase()
        .includes(search.toLowerCase()) ||

      product.category
        .toLowerCase()
        .includes(search.toLowerCase());

    const categoryMatch =
      category === "All" ||
      product.category === category;

    return searchMatch && categoryMatch;
  });

  // Sorting
  let finalProducts = [...filteredProducts];

  if (sort === "high") {
    finalProducts.sort(
      (a, b) => b.rating.rate - a.rating.rate
    );
  }

  if (sort === "low") {
    finalProducts.sort(
      (a, b) => a.rating.rate - b.rating.rate
    );
  }

  return (
    <>
      <div className="products-header">

        <h1>Electronics Products</h1>

        <Link
          to="/add-product"
          className="add-product-btn"
        >
          Add Product
        </Link>

      </div>

      <div className="filters">

        <input
          type="text"
          placeholder="Search Product..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >
          {categories.map((cat) => (
            <option
              key={cat}
              value={cat}
            >
              {cat}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) =>
            setSort(e.target.value)
          }
        >
          <option value="">
            Sort Rating
          </option>

          <option value="high">
            High To Low
          </option>

          <option value="low">
            Low To High
          </option>
        </select>

      </div>

      <div className="products">

        {finalProducts.map((product) => (

          <ProductCard
            key={product.id}
            product={product}
            onDelete={deleteProduct}
          />

        ))}

      </div>
    </>
  );
}

export default Products;