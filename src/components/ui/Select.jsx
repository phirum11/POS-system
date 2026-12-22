import React, { useCallback, useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Check, ChevronDown, ChevronUp } from 'lucide-react'
import { useI18n } from '../../i18n'
import { combineClassNames } from '../../utils/combineClassNames'

const Select = ({
  label,
  options = [],
  value,
  onChange,
  icon: Icon,
  iconClassName,
  placeholder,
  variant = 'default',
  disabled = false,
  className,
  containerClassName,
  id,
  'aria-label': ariaLabel,
}) => {
  const { t } = useI18n()
  const resolvedPlaceholder = placeholder ?? t('common.selectPlaceholder')
  const generatedId = useId()
  const triggerId = id || generatedId
  const [open, setOpen] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(-1)
  const [coords, setCoords] = useState({
    top: 0,
    bottom: undefined,
    left: 0,
    width: 0,
    maxHeight: 240,
  })

  const triggerRef = useRef(null)
  const menuRef = useRef(null)

  const selectedOption = options.find((opt) => String(opt.value) === String(value))
  const isMint = variant === 'mint'

  const updatePosition = useCallback(() => {
    const el = triggerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const estimatedHeight = Math.min(256, Math.max(48, options.length * 40 + 12))
    const spaceBelow = window.innerHeight - rect.bottom - 12
    const spaceAbove = rect.top - 12
    const openUpward = spaceBelow < estimatedHeight && spaceAbove > spaceBelow
    const maxHeight = Math.max(120, Math.min(260, openUpward ? spaceAbove : spaceBelow))
    const minMenuWidth = Math.max(rect.width, 132)
    const maxLeft = Math.max(8, window.innerWidth - minMenuWidth - 8)

    setCoords({
      top: openUpward ? undefined : rect.bottom + 6,
      bottom: openUpward ? window.innerHeight - rect.top + 6 : undefined,
      left: Math.max(8, Math.min(rect.left, maxLeft)),
      width: rect.width,
      maxHeight,
    })
  }, [options.length])

  const openMenu = useCallback(() => {
    if (disabled) return
    updatePosition()
    const idx = options.findIndex((opt) => String(opt.value) === String(value))
    setHighlightedIndex(idx >= 0 ? idx : 0)
    setOpen(true)
  }, [disabled, options, updatePosition, value])

  const selectOption = useCallback(
    (opt) => {
      onChange?.({ target: { value: opt.value } })
      setOpen(false)
      triggerRef.current?.focus()
    },
    [onChange],
  )

  useEffect(() => {
    if (!open) return undefined

    const handlePointerDown = (event) => {
      const target = event.target
      if (triggerRef.current?.contains(target) || menuRef.current?.contains(target)) return
      setOpen(false)
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        setOpen(false)
        triggerRef.current?.focus()
        return
      }
      if (event.key === 'ArrowDown') {
        event.preventDefault()
        setHighlightedIndex((prev) => (options.length ? (prev + 1) % options.length : -1))
      } else if (event.key === 'ArrowUp') {
        event.preventDefault()
        setHighlightedIndex((prev) =>
          options.length ? (prev - 1 + options.length) % options.length : -1,
        )
      } else if (event.key === 'Enter' || event.key === ' ') {
        if (highlightedIndex >= 0 && options[highlightedIndex]) {
          event.preventDefault()
          selectOption(options[highlightedIndex])
        }
      }
    }

    const handleReposition = () => updatePosition()

    window.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('keydown', handleKeyDown, true)
    window.addEventListener('resize', handleReposition)
    window.addEventListener('scroll', handleReposition, true)

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('keydown', handleKeyDown, true)
      window.removeEventListener('resize', handleReposition)
      window.removeEventListener('scroll', handleReposition, true)
    }
  }, [highlightedIndex, open, options, selectOption, updatePosition])

  return (
    <div className={combineClassNames('space-y-1.5', containerClassName)}>
      {label ? (
        <label htmlFor={triggerId} className="block text-sm font-medium text-[var(--color-muted)]">
          {label}
        </label>
      ) : null}

      <div className="relative flex items-center">
        {Icon ? (
          <span
            className={combineClassNames(
              'pointer-events-none absolute inset-y-0 left-3.5 flex items-center',
              isMint ? 'text-[var(--color-brand)]' : 'text-[var(--color-muted)]',
              iconClassName,
            )}
          >
            <Icon className="h-4 w-4" strokeWidth={1.8} />
          </span>
        ) : null}

        <button
          id={triggerId}
          ref={triggerRef}
          type="button"
          disabled={disabled}
          aria-label={ariaLabel || label}
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => (open ? setOpen(false) : openMenu())}
          className={combineClassNames(
            'w-full flex items-center justify-between text-left text-sm font-normal transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none',
            isMint
              ? 'h-10 rounded-[6px] border border-[var(--color-brand)] bg-[var(--color-brand)] text-white hover:bg-[var(--color-dark-hover)]'
              : combineClassNames(
                  'h-10 rounded-[6px] border bg-[var(--color-white)] text-[var(--color-ink)]',
                  open
                    ? 'border-[var(--color-brand)]'
                    : 'border-[var(--color-border)] hover:border-[var(--color-brand)]/60',
                ),
            Icon ? 'pl-10 pr-9' : 'pl-3.5 pr-9',
            className,
          )}
        >
          <span className={combineClassNames('truncate', !selectedOption && 'text-[var(--color-quiet)]')}>
            {selectedOption ? selectedOption.label : resolvedPlaceholder}
          </span>
        </button>

        <span
          className={combineClassNames(
            'pointer-events-none absolute inset-y-0 right-3 flex items-center',
            isMint ? 'text-[var(--color-brand)]' : 'text-[var(--color-muted)]',
          )}
        >
          {open ? (
            <ChevronUp className="h-4 w-4" strokeWidth={1.8} />
          ) : (
            <ChevronDown className="h-4 w-4" strokeWidth={1.8} />
          )}
        </span>
      </div>

      {open && typeof document !== 'undefined'
        ? createPortal(
            <div
              ref={menuRef}
              role="listbox"
              aria-labelledby={triggerId}
              style={{
                position: 'fixed',
                top: coords.top,
                bottom: coords.bottom,
                left: coords.left,
                minWidth: Math.max(coords.width, 132),
                width: 'max-content',
                maxWidth: 'calc(100vw - 16px)',
                maxHeight: coords.maxHeight,
                zIndex: 80,
              }}
              className="overflow-y-auto rounded-[6px] border border-[var(--color-border)] bg-[var(--color-white)] p-1"
            >
              {options.map((opt, idx) => {
                const isSelected = String(opt.value) === String(value)
                const isHighlighted = idx === highlightedIndex
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setHighlightedIndex(idx)}
                    onClick={() => selectOption(opt)}
                    className={combineClassNames(
                      'flex w-full items-center justify-between gap-2 rounded-[4px] px-3 py-2 text-left text-sm font-normal cursor-pointer',
                      isSelected
                        ? 'bg-[var(--color-brand)] text-white'
                        : isHighlighted
                          ? 'bg-[var(--color-subtle)] text-[var(--color-ink)]'
                          : 'text-[var(--color-ink)] hover:bg-[var(--color-subtle)]',
                    )}
                  >
                    <span className="whitespace-nowrap">{opt.label}</span>
                    {isSelected ? <Check className="h-4 w-4 shrink-0" strokeWidth={1.8} /> : null}
                  </button>
                )
              })}
            </div>,
            document.body,
          )
        : null}
    </div>
  )
}

export default Select
