import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  useEffect(() => {
    setLoading(true);
    setError(false);

    fetch(`https://dummyjson.com/products/${id}`)
      .then((response) => response.json())
      .then((data) => {setProduct(data);setLoading(false);})
      .catch(() => { setError(true); setLoading(false);});
  }, [id]);

  if (loading) {
    return (
      <main className="page">
        <p className="status">Загрузка товара...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="page">
        <p className="status">Ошибка загрузки товара.</p>
        <Link className="back" to="/">
          Назад к каталогу
        </Link>
      </main>
    );
  }

  return (
    <main className="page">
      <Link className="back" to="/">
        ← Назад к каталогу
      </Link>

      <article className="box">
        <div className="image-wrap">
          <img className="big" src={product.thumbnail} alt={product.title} />
        </div>
        <div className="info">
          <h1 className="title">{product.title}</h1>
          <p className="desc">{product.description}</p>

          <div className="price-block">
            <p className="detail-price">${product.price}</p>
            <p className="discount">-{product.discountPercentage}%</p>
          </div>

          <dl className="grid">
            <div className="item">
              <dt>Рейтинг:</dt>
              <dd>⭐ {product.rating}</dd>
            </div>
            <div className="item">
              <dt>Бренд:</dt>
              <dd>{product.brand}</dd>
            </div>
            <div className="item">
              <dt>Категория:</dt>
              <dd>{product.category}</dd>
            </div>
            <div className="item">
              <dt>В наличии:</dt>
              <dd>{product.stock} шт</dd>
            </div>
            <div className="item">
              <dt>Вес:</dt>
              <dd>{product.weight} г</dd>
            </div>
            <div className="item">
              <dt>Доступность:</dt>
              <dd>{product.availabilityStatus}</dd>
            </div>
          </dl>
        </div>
      </article>
    </main>
  );
}

export default ProductDetailsPage;
