import React, { type ChangeEventHandler } from 'react'
import styles from './Checkbox.module.css'
import { clsx } from '../../utils/clsx'

interface CheckboxProps {
  value?: string
  onChange?: ChangeEventHandler<HTMLInputElement>
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
  className?: string
  label?: string
}

export const Checkbox: React.FC<CheckboxProps> = ({
  value,
  onChange,
  checked,
  onCheckedChange,
  className,
  label,
}) => {
  const isControlled = typeof checked === 'boolean'
  const handleChange: ChangeEventHandler<HTMLInputElement> = (e) => {
    onCheckedChange?.(e.target.checked)
    onChange?.(e)
  }
  return (
    <div className={clsx(styles.checkboxContainer, className)}>
      <input
        type="checkbox"
        className={styles.checkbox}
        value={value}
        checked={isControlled ? checked : undefined}
        onChange={handleChange}
      />
      {label && <label className={styles.label}>{label}</label>}
    </div>
  )
}
