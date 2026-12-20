import { STORE } from '../../config/store'
import styles from './Footer.module.css'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const waLink = `https://wa.me/${STORE.whatsappNumber}`

  return (
    <footer id="contact" className="container">
      <div className={styles.box}>
        <div>
          <p className={styles.line}>© {YEAR} {STORE.name}</p>
          <p className={styles.line}>All rights reserved</p>
        </div>
        <div className={styles.links}>
          <a href={waLink} target="_blank" rel="noreferrer">WhatsApp</a>
          {STORE.instagram && (
            <a href={STORE.instagram} target="_blank" rel="noreferrer">Instagram</a>
          )}
        </div>
      </div>
    </footer>
  )
}
