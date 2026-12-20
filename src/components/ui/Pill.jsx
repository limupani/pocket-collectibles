import styles from './Pill.module.css'

// Rounded outlined button/badge — the core shape of the UI.
// variant: 'outline' (default) | 'solid' | 'accent'
export default function Pill({ as: Tag = 'button', variant = 'outline', className = '', children, ...props }) {
  return (
    <Tag className={`${styles.pill} ${styles[variant]} ${className}`} {...props}>
      {children}
    </Tag>
  )
}
