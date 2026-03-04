export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-emoji">{product.image}</div>
      <div className="product-body">
        <p className="product-category">{product.category}</p>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.description}</p>
        <div className="product-tags">
          {product.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
        <div className="product-footer">
          <span className="product-price">${product.price}</span>
          <button className="add-btn">Add to Cart</button>
        </div>
      </div>
    </div>
  );
}
