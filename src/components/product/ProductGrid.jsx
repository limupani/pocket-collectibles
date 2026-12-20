import ProductCard from './ProductCard'
import styles from './ProductGrid.module.css'

// Lays out any list of products. Pass a filtered list to show a subset.
export default function ProductGrid({ products, onAdd }) {
  if (!products.length) {
    return <p className={`${styles.empty} label`}>No products yet — check back soon.</p>
  }

  return (
    <div className={styles.grid}>
      {products.map((product, i) => (
        <div key={product.id} className={styles.cell} style={{ '--i': i }}>
          <ProductCard product={product} onAdd={onAdd} />
        </div>
      ))}
    </div>
  )
}
