import { useEffect, useState } from 'react'
import { formatPrice } from '../../utils/formatPrice'
import Pill from '../ui/Pill'
import ProductImage from './ProductImage'
import styles from './ProductCard.module.css'

// One product tile. Knows nothing about the cart — it just calls onAdd(product).
export default function ProductCard({ product, onAdd }) {
  const { name, price, image, category } = product
  const soldOut = product.inStock === false
  const [justAdded, setJustAdded] = useState(false)

  // "Added ✓" flashes for a moment after each tap.
  useEffect(() => {
    if (!justAdded) return
    const timer = setTimeout(() => setJustAdded(false), 1200)
    return () => clearTimeout(timer)
  }, [justAdded])

  function handleAdd() {
    onAdd?.(product)
    setJustAdded(true)
  }

  let buttonText = '+ Add'
  if (soldOut) buttonText = 'Sold out'
  else if (justAdded) buttonText = 'Added ✓'

  return (
    <article className={`${styles.card} ${soldOut ? styles.soldOut : ''}`}>
      <ProductImage src={image} alt={name} />

      <div className={styles.body}>
        {category && <span className={`${styles.category} label`}>{category}</span>}
        <h3 className={styles.name}>{name}</h3>
      </div>

      <div className={styles.footer}>
        <span className={styles.price}>{formatPrice(price)}</span>
        <Pill
          variant={soldOut ? 'outline' : justAdded ? 'solid' : 'accent'}
          className={styles.add}
          onClick={handleAdd}
          disabled={soldOut}
          aria-label={soldOut ? `${name} is sold out` : `Add ${name} to cart`}
        >
          {buttonText}
        </Pill>
      </div>
    </article>
  )
}
