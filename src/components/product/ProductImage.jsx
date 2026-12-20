import Asterisk from '../ui/Asterisk'
import styles from './ProductImage.module.css'

// Shows the product photo, or a styled placeholder when `src` is empty.
export default function ProductImage({ src, alt }) {
  if (src) {
    return (
      <div className={styles.frame}>
        <img src={src} alt={alt} loading="lazy" className={styles.img} />
      </div>
    )
  }

  return (
    <div className={`${styles.frame} ${styles.placeholder}`} role="img" aria-label={alt}>
      <Asterisk size={34} color="var(--ink)" />
    </div>
  )
}
