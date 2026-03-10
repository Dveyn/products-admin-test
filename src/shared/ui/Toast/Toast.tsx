import React from 'react'
import { useToastStore } from './toast.store'
import styles from './Toast.module.css'

export const Toast: React.FC = () => {
  const message = useToastStore((s) => s.message)

  if (!message) return null

  return <div className={styles.container} role="status">{message}</div>
}
