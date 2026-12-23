import { products } from '../data/products'
import { useCart } from '../hooks/useCart'
import ProductGrid from '../components/product/ProductGrid'
import styles from './CatalogPage.module.css'

export default function CatalogPage() {
  const { addItem } = useCart()
  const count = String(products.length).padStart(2, '0')

  return (
    <main id="top" className="container">
      <section id="catalog" className={styles.catalog}>
        <div className={styles.sectionHead}>
          <span className="label">Latest drops</span>
          <span className="label">{count} items</span>
        </div>

        <ProductGrid products={products} onAdd={(product) => addItem(product.id)} />
      </section>
    </main>
  )
}
