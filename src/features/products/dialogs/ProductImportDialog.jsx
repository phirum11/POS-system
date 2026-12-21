import React, { useRef, useState } from 'react'
import { Check, FileSpreadsheet, Upload } from 'lucide-react'
import Dialog from '../../../components/ui/Dialog'
import Button from '../../../components/ui/Button'
import { useI18n } from '../../../i18n'
import { formatNumberByLanguage } from '../../../utils/formatDate'
import { parseCsvText } from '../../../utils/exportCsv'

function mapCsvRowToProduct(row, index) {
  const name = row.name || row.product || row.title || row['ឈ្មោះ'] || ''
  if (!name) return null
  const price = Math.max(0, Number(row.price || row.sellprice || row['តម្លៃ'] || 0) || 0)
  const cost = Math.max(0, Number(row.cost || Math.round(price * 0.6)) || 0)
  const stock = Math.max(0, Number(row.stock || row.qty || row.quantity || row['ស្តុក'] || 0) || 0)
  const sku = row.sku || `CSV-${String(Date.now()).slice(-4)}-${index + 1}`
  const category = row.category || row['ប្រភេទ'] || 'ភេសជ្ជៈ'
  const unit = row.unit || row['ឯកតា'] || 'កែវ'

  return {
    id: `prd-csv-${Date.now()}-${index}`,
    name,
    sku,
    category,
    price,
    cost,
    stock,
    minStock: Math.max(5, Number(row.minstock || row.min || 10) || 10),
    unit,
    active: true,
  }
}

const ProductImportDialog = ({ open, onClose, onConfirm }) => {
  const { language, t } = useI18n()
  const inputRef = useRef(null)
  const [fileName, setFileName] = useState('')
  const [parsedProducts, setParsedProducts] = useState([])
  const [errorMsg, setErrorMsg] = useState('')

  const resetState = () => {
    setFileName('')
    setParsedProducts([])
    setErrorMsg('')
    if (inputRef.current) inputRef.current.value = ''
  }

  const handleClose = () => {
    resetState()
    onClose?.()
  }

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    setFileName(file.name)
    setErrorMsg('')

    try {
      const text = await file.text()
      const { rows } = parseCsvText(text)
      const mapped = rows.map(mapCsvRowToProduct).filter(Boolean)

      if (mapped.length === 0) {
        setParsedProducts([])
        setErrorMsg(t('products.importDialog.invalidFile'))
        return
      }
      setParsedProducts(mapped)
    } catch {
      setParsedProducts([])
      setErrorMsg(t('products.importDialog.invalidFile'))
    }
  }

  const handleConfirm = () => {
    if (parsedProducts.length === 0) {
      inputRef.current?.click()
      return
    }
    const batch = [...parsedProducts]
    resetState()
    onConfirm?.(batch)
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      title={t('products.importDialog.title')}
      subtitle={t('products.importDialog.subtitle')}
      footer={
        <>
          <Button variant="outline" onClick={handleClose} className="min-w-[110px]">
            {t('common.cancel')}
          </Button>
          <Button
            variant="primary"
            onClick={handleConfirm}
            disabled={fileName !== '' && parsedProducts.length === 0}
            className="flex-1"
          >
            <Check className="h-4 w-4" strokeWidth={1.8} />
            <span>
              {parsedProducts.length > 0
                ? t('products.importDialog.confirm')
                : t('products.importDialog.chooseFile')}
            </span>
          </Button>
        </>
      }
    >
      <div className="space-y-3">
        <input
          ref={inputRef}
          type="file"
          accept=".csv,text/csv"
          onChange={handleFileChange}
          className="sr-only"
        />

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-[6px] border border-dashed border-[var(--color-border)] bg-[var(--color-subtle)] p-6 text-center transition-colors hover:border-[var(--color-brand)] hover:bg-[var(--color-mint)]/35"
        >
          {parsedProducts.length > 0 ? (
            <FileSpreadsheet className="h-6 w-6 text-[var(--color-brand)]" strokeWidth={1.8} />
          ) : (
            <Upload className="h-6 w-6 text-[var(--color-brand)]" strokeWidth={1.8} />
          )}
          <span className="text-sm font-medium text-[var(--color-ink)]">
            {fileName
              ? t('products.importDialog.selectedFile', { name: fileName })
              : t('products.importDialog.chooseFile')}
          </span>
          <span className="text-xs text-[var(--color-muted)]">{t('products.importDialog.hint')}</span>
        </button>

        {parsedProducts.length > 0 ? (
          <div className="rounded-[6px] bg-[var(--color-mint)] px-3.5 py-2.5 text-sm font-medium text-[var(--color-brand)]">
            {t('products.importDialog.parsedCount', {
              count: formatNumberByLanguage(parsedProducts.length, language),
            })}
          </div>
        ) : null}

        {errorMsg ? (
          <div className="rounded-[6px] border border-[var(--color-border)] bg-[var(--color-subtle)] px-3.5 py-2.5 text-sm font-medium text-[var(--color-ink)]">
            {errorMsg}
          </div>
        ) : null}
      </div>
    </Dialog>
  )
}

export default ProductImportDialog
