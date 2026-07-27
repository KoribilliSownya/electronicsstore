import { Link } from "react-router-dom";

function ProductCard({ product, onDelete }) {
  return (
    <div className="card">
      <img
        src={product.image}
        alt={product.title}
      />

      <h3>{product.title}</h3>

      <p>Brand: {product.brand}</p>

      <p>Category: {product.category}</p>

      <p>Price: ₹{product.price}</p>

      <p>⭐ {product.rating.rate}</p>

      <Link to={`/products/${product.id}`}>
        View Details
      </Link>

      <Link to={`/edit-product/${product.id}`}>
        Edit
      </Link>

      <button
      className="delete-btn"
        onClick={() => onDelete(product.id)}
      >
        Delete
      </button>
    </div>
  );
}

export default ProductCard;