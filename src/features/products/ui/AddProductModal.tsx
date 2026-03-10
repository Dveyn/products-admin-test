import React, { useState } from 'react'
import { Input } from '../../../shared/ui'
import { useProductsStore } from '../store/products.store'
import { useToastStore } from '../../../shared/ui/Toast/toast.store'
import styles from './AddProductModal.module.css'

interface AddProductModalProps {
  isOpen: boolean
  onClose: () => void
}

export const AddProductModal: React.FC<AddProductModalProps> = ({ isOpen, onClose }) => {
  const addProductLocal = useProductsStore((s) => s.addProductLocal)
  const showToast = useToastStore((s) => s.show)

  const [title, setTitle] = useState('')
  const [price, setPrice] = useState('')
  const [brand, setBrand] = useState('')
  const [sku, setSku] = useState('')
  const [thumbnail, setThumbnail] = useState('')
  const [titleError, setTitleError] = useState('')
  const [priceError, setPriceError] = useState('')
  const [brandError, setBrandError] = useState('')
  const [skuError, setSkuError] = useState('')

  const resetForm = () => {
    setTitle('')
    setPrice('')
    setBrand('')
    setSku('')
    setThumbnail('')
    setTitleError('')
    setPriceError('')
    setBrandError('')
    setSkuError('')
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = () => setThumbnail(String(reader.result))
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  const handleClose = () => {
    resetForm()
    onClose()
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setTitleError('')
    setPriceError('')
    setBrandError('')
    setSkuError('')

    const hasTitle = title.trim().length > 0
    const hasBrand = brand.trim().length > 0
    const hasSku = sku.trim().length > 0
    const priceNum = parseFloat(price.replace(',', '.'))
    const hasPrice = !Number.isNaN(priceNum) && priceNum >= 0

    if (!hasTitle) setTitleError('Обязательное поле')
    if (!hasPrice || price.trim() === '') setPriceError(price.trim() === '' ? 'Обязательное поле' : 'Введите число')
    if (!hasBrand) setBrandError('Обязательное поле')
    if (!hasSku) setSkuError('Обязательное поле')

    if (!hasTitle || !hasBrand || !hasSku || !hasPrice) return

    addProductLocal({
      title: title.trim(),
      price: priceNum,
      brand: brand.trim(),
      sku: sku.trim(),
      thumbnail: thumbnail.trim() || undefined,
    })
    showToast('Товар добавлен')
    handleClose()
  }

  if (!isOpen) return null

  return (
    <div className={styles.overlay} onClick={handleClose} role="dialog" aria-modal="true" aria-labelledby="add-product-title">
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2 id="add-product-title" className={styles.title}>Добавить товар</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formRow}>
            <Input
              label="Наименование"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Наименование"
              type="text"
              error={titleError}
              required
            />
          </div>
          <div className={styles.formRow}>
            <Input
              label="Цена, Р"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="0,00"
              type="text"
              error={priceError}
              required
            />
          </div>
          <div className={styles.formRow}>
            <Input
              label="Вендор"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="Вендор"
              type="text"
              error={brandError}
              required
            />
          </div>
          <div className={styles.formRow}>
            <Input
              label="Артикул"
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              placeholder="Артикул"
              type="text"
              error={skuError}
              required
            />
          </div>
          <div className={styles.formRow}>
            <label className={styles.fieldLabel}>Изображение (необязательно)</label>
            <div className={styles.imageField}>
              <Input
                label=""
                value={thumbnail}
                onChange={(e) => setThumbnail(e.target.value)}
                placeholder="Ссылка на изображение"
                type="url"
              />
              <span className={styles.or}>или</span>
              <label className={styles.fileLabel}>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className={styles.fileInput}
                />
                Выбрать файл
              </label>
            </div>
            {thumbnail && (
              <div className={styles.previewWrap}>
                <img src={thumbnail} alt="" className={styles.preview} onError={() => setThumbnail('')} />
              </div>
            )}
          </div>
          <div className={styles.actions}>
            <button type="button" className={styles.cancelBtn} onClick={handleClose}>
              Отмена
            </button>
            <button type="submit" className={styles.submitBtn}>
              Добавить
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
