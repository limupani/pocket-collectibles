import { useCart } from '../../hooks/useCart'
import { formatPrice } from '../../utils/formatPrice'
import ProductImage from '../product/ProductImage'
import QuantityStepper from './QuantityStepper'
import styles from './CartItem.module.css'

// One row in the cart: thumbnail · name + unit price · stepper · line total · remove
export default function CartItem({ item }) {
  const { addItem, decrementItem, removeItem } = useCart()

  return (
    <li className={styles.row}>
      <div className={styles.thumb}>
        <ProductImage src={item.image} alt={item.name} />
      </div>

      <div className={styles.info}>
        <p className={styles.name}>{item.name}</p>
        <p className={`${styles.unit} label`}>{formatPrice(item.price)} each</p>
        <QuantityStepper
          quantity={item.quantity}
          label={item.name}
          onIncrement={() => addItem(item.id)}
          onDecrement={() => decrementItem(item.id)}
        />
      </div>

      <div className={styles.side}>
        <button
          type="button"
          className={styles.remove}
          onClick={() => removeItem(item.id)}
          aria-label={`Remove ${item.name} from cart`}
        >
          ×
        </button>
        <span className={styles.total}>{formatPrice(item.lineTotal)}</span>
      </div>
    </li>
  )
}
