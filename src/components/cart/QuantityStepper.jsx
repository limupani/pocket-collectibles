import styles from './QuantityStepper.module.css'

// [ − 2 + ]  — going below 1 removes the item (handled by the cart).
export default function QuantityStepper({ quantity, onIncrement, onDecrement, label = 'item' }) {
  return (
    <div className={styles.stepper}>
      <button type="button" onClick={onDecrement} aria-label={`Remove one ${label}`}>
        −
      </button>
      <span className={styles.qty} aria-live="polite">
        {quantity}
      </span>
      <button type="button" onClick={onIncrement} aria-label={`Add one more ${label}`}>
        +
      </button>
    </div>
  )
}
