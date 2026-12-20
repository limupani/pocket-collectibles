import { STORE } from '../../config/store'
import Pill from '../ui/Pill'
import styles from './Header.module.css'

export default function Header({ cartCount = 0, onCartClick }) {
  return (
    <header className={styles.wrap}>
      <div className={`container ${styles.inner}`}>
        <a href="#top" className={styles.brand} aria-label={`${STORE.name} home`}>
          <img src={STORE.logo} alt="" className={styles.logo} />
          <span className={styles.name}>
            Pocket<span className={styles.slash}>/</span>Collectibles
          </span>
        </a>

        <nav className={styles.nav}>
          <a href="#catalog" className={`${styles.link} label`}>Catalog</a>
          <a href="#contact" className={`${styles.link} label`}>Contact</a>
          <Pill variant="solid" onClick={onCartClick} aria-label={`Open cart, ${cartCount} items`}>
            Cart <span key={cartCount} className={`${styles.count} ${cartCount ? styles.bump : ''}`}>({cartCount})</span>
          </Pill>
        </nav>
      </div>
    </header>
  )
}
