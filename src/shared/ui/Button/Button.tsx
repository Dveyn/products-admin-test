import React from 'react'
import styles from './Button.module.css'
import { clsx } from '../../utils/clsx'

interface ButtonProps {
  children: React.ReactNode
  onClick: () => void
  className?: string
}

export const Button: React.FC<ButtonProps> = ({ children, onClick, className }) => {
  return <button className={clsx(styles.button, className)} onClick={onClick}>{children}</button>
}
