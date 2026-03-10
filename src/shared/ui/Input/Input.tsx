import React, { type ChangeEventHandler } from 'react'
import styles from './Input.module.css'
import { clsx } from '../../utils/clsx'

interface InputProps {
  value: string
  onChange: ChangeEventHandler<HTMLInputElement>
  className?: string
  label?: string
  type?: 'text' | 'password' | 'email' | 'number' | 'tel' | 'url' | 'search' | 'date' | 'time' | 'datetime-local' | 'month' | 'week'
  placeholder?: string
  icon?: React.ReactNode
  rightIcon?: React.ReactNode
  error?: string
  required?: boolean
  disabled?: boolean
}

export const Input: React.FC<InputProps> = ({
  value, onChange, className, label,
  type = 'text', placeholder, icon, rightIcon, error,
  required = false, disabled = false
}) => {
  return (
    <div className={styles.inputWrapper}>
      <label className={styles.label}>{label}</label>
      <div className={styles.inputContainer}>
        {icon && <div className={styles.icon}>{icon}</div>}
        <input className={clsx(styles.input, className)} value={value}
          onChange={onChange} type={type} placeholder={placeholder}
          disabled={disabled} required={required} />
        {rightIcon && <div className={styles.rightIcon}>{rightIcon}</div>}
      </div>
      {error && <div className={styles.error}>{error}</div>}
    </div>
  )
}
