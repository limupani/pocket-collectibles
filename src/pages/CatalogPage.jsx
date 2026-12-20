import { STORE } from '../config/store'
import { products } from '../data/products'
import { useCart } from '../hooks/useCart'
import Asterisk from '../components/ui/Asterisk'
import ProductGrid from '../components/product/ProductGrid'
import styles from './CatalogPage.module.css'

export default function CatalogPage() {
  const { addItem } = useCart()
  const { word, wordType, definition } = STORE.hero
  const count = String(products.length).padStart(2, '0')

  return (
    <main id="top" className="container">
      {/* hero: small meta bar + dictionary-style entry */}
      <section className={styles.hero}>
        <div className={`${styles.metaBar} label`}>
          <span>{STORE.name}</span>
          <span className={styles.metaMid}>Catalog</span>
          <span>{count} items</span>
        </div>

        <h1 className={styles.entry}>
          <Asterisk className={styles.asterisk} />
          <span className={styles.word}>{word}</span>
          <span className={styles.wordType}>{wordType}</span>
        </h1>

        <p className={styles.definition}>{definition}</p>
      </section>

      <section id="catalog">
        <div className={styles.sectionHead}>
          <span className="label">Latest drops</span>
        </div>

        <ProductGrid products={products} onAdd={(product) => addItem(product.id)} />
      </section>
    </main>
  )
}
