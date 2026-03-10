import React from 'react'
import styles from './Button.module.css'
import { clsx } from '../../utils/clsx'

interface ButtonProps {
  children: React.ReactNode
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void
  className?: string
  type?: 'button' | 'submit' | 'reset'
}

export const Button: React.FC<ButtonProps> = ({ children, onClick, className, type = 'button' }) => {
  return <button type={type} className={clsx(styles.button, className)} onClick={onClick}>{children}</button>
}
