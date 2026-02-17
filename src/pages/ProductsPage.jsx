import { useEffect, useState } from 'react';
import ProductList from '../components/ProductList';

function ProductsPage() {
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const url = query
      ? `https://dummyjson.com/products/search?q=${query}`
      : 'https://dummyjson.com/products';

    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      });
  }, [query]);
  return (
    <main className="page">
      <h1 className="title">Каталог товаров</h1>

      <div className="search">
        <input
          id="search"
          className="input"
          type="text"
          placeholder="Поиск товаров..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      {loading && <p className="status">Загрузка...</p>}
      {!loading && products.length === 0 && (
        <p className="status">Товары не найдены.</p>
      )}
      {!loading && products.length > 0 && <ProductList products={products} />}
    </main>
  );
}

export default ProductsPage;
