export function Skeleton() {
  return (
    <div className="product-card" aria-hidden="true">
      <div className="skeleton-box skeleton-media" />
      <div className="skeleton-box skeleton-line" />
      <div className="skeleton-box skeleton-line skeleton-line--short" />
      <div className="skeleton-box skeleton-price" />
      <div className="product-actions">
        <div className="skeleton-box skeleton-btn" />
        <div className="skeleton-box skeleton-btn" />
      </div>
    </div>
  );
}
