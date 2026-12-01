function SkeletonBlock({ className = "" }) {
  return <div className={`skeleton ${className}`} aria-hidden="true" />;
}

function ProductPlaceholders({ announce = false }) {
  return (
    <div
      className="skeleton-product-grid"
      role={announce ? "status" : undefined}
      aria-label={announce ? "Loading products" : undefined}
    >
      {Array.from({ length: 4 }, (_, index) => (
        <article className="card product-skeleton" key={index} aria-hidden="true">
          <SkeletonBlock className="skeleton-wishlist-button" />
          <SkeletonBlock className="skeleton-image" />
          <div className="skeleton-info">
            <SkeletonBlock className="skeleton-title" />
          </div>
          <SkeletonBlock className="skeleton-product-button" />
        </article>
      ))}
      {announce && <span className="sr-only">Loading products...</span>}
    </div>
  );
}

function StorefrontSkeleton() {
  return (
    <div className="skeleton-page" role="status" aria-label="Loading Mangalya">
      <header className="skeleton-header">
        <div className="skeleton-brand">
          <SkeletonBlock className="skeleton-logo" />
          <SkeletonBlock className="skeleton-brand-name" />
        </div>
        <nav className="skeleton-header-actions" aria-hidden="true">
          <SkeletonBlock className="skeleton-icon-button" />
          <SkeletonBlock className="skeleton-icon-button" />
          <SkeletonBlock className="skeleton-icon-button" />
        </nav>
      </header>
      <main className="wrap skeleton-storefront">
        <SkeletonBlock className="skeleton-banner" />
        <div className="skeleton-categories" aria-hidden="true">
          {Array.from({ length: 6 }, (_, index) => (
            <div className="skeleton-category" key={index}>
              <SkeletonBlock className="skeleton-category-icon" />
              <SkeletonBlock className="skeleton-category-label" />
            </div>
          ))}
        </div>
        <div className="skeleton-section-heading">
          <SkeletonBlock className="skeleton-heading" />
          <SkeletonBlock className="skeleton-heading-subtitle" />
        </div>
        <ProductPlaceholders />
      </main>
      <span className="sr-only">Loading products and collections...</span>
    </div>
  );
}

function AdminSkeleton() {
  return (
    <div className="skeleton-admin" role="status" aria-label="Loading admin panel">
      <aside className="skeleton-admin-sidebar" aria-hidden="true">
        <div className="skeleton-admin-brand">
          <SkeletonBlock className="skeleton-logo" />
          <SkeletonBlock className="skeleton-brand-name" />
        </div>
        <div className="skeleton-admin-nav">
          {Array.from({ length: 5 }, (_, index) => (
            <SkeletonBlock className="skeleton-admin-nav-item" key={index} />
          ))}
        </div>
        <SkeletonBlock className="skeleton-admin-logout" />
      </aside>
      <main className="skeleton-admin-workspace">
        <header className="skeleton-admin-header">
          <SkeletonBlock className="skeleton-admin-mobile-menu" />
          <div>
            <SkeletonBlock className="skeleton-admin-eyebrow" />
            <SkeletonBlock className="skeleton-admin-title" />
          </div>
          <div className="skeleton-admin-header-actions" aria-hidden="true">
            <SkeletonBlock className="skeleton-icon-button" />
            <SkeletonBlock className="skeleton-icon-button" />
          </div>
        </header>
        <div className="skeleton-admin-stats" aria-hidden="true">
          {Array.from({ length: 3 }, (_, index) => (
            <div className="admin-stat" key={index}>
              <SkeletonBlock className="skeleton-stat-label" />
              <SkeletonBlock className="skeleton-stat-value" />
            </div>
          ))}
        </div>
        <section className="skeleton-admin-form" aria-hidden="true">
          <SkeletonBlock className="skeleton-admin-form-heading" />
          <SkeletonBlock className="skeleton-admin-label" />
          <SkeletonBlock className="skeleton-admin-field" />
          <SkeletonBlock className="skeleton-admin-label" />
          <SkeletonBlock className="skeleton-admin-field" />
          <SkeletonBlock className="skeleton-admin-label" />
          <SkeletonBlock className="skeleton-admin-textarea" />
          <SkeletonBlock className="skeleton-admin-button" />
        </section>
      </main>
      <span className="sr-only">Loading admin panel...</span>
    </div>
  );
}

export default function Skeleton({ variant = "page" }) {
  if (variant === "products") return <ProductPlaceholders announce />;
  if (variant === "admin") return <AdminSkeleton />;
  return <StorefrontSkeleton />;
}
