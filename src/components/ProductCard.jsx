import { Link } from 'react-router-dom';
function ProductCard({ product }) {
  return (
    <Link className="card" to={`/products/${product.id}`}>
      <img className="img" src={product.thumbnail} alt={product.title} />
      <div className="body">
        <h2 className="card-title">{product.title}</h2>
        <p className="card-category">{product.category}</p>
        <div className="card-row">
          <p className="price">${product.price}</p>
          <p className="rating">⭐ {product.rating}</p>
        </div>
      </div>
    </Link>
  );
}
export default ProductCard;
