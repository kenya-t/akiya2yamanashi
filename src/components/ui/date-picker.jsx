import { useRef, useState } from 'react'
import { format } from 'date-fns'
import { Calendar as CalendarIcon } from 'lucide-react'
import { ja } from 'react-day-picker/locale'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'

function parseLocalDate(value) {
  if (!value) return undefined
  const [year, month, day] = value.split('-').map(Number)
  if (!year || !month || !day) return undefined
  return new Date(year, month - 1, day)
}

function formatLocalDate(date) {
  if (!date) return ''
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return [year, month, day].join('-')
}

function formatJapaneseCaption(month) {
  return format(month, 'yyyy年M月', { locale: ja })
}

export function DatePicker({
  id,
  name,
  value,
  min,
  required = false,
  placeholder = '日付を選択',
  portalContainer,
  onChange,
}) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef(null)
  const selected = parseLocalDate(value)
  const minDate = parseLocalDate(min)
  const startMonth = minDate ? new Date(minDate.getFullYear(), minDate.getMonth(), 1) : undefined

  function handleSelect(date) {
    if (!date) {
      if (required) return
      onChange('')
      setOpen(false)
      return
    }
    onChange(formatLocalDate(date))
    setOpen(false)
  }

  return (
    <div className="date-picker">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            ref={triggerRef}
            id={id}
            type="button"
            className={cn('field-control date-picker__trigger', !selected && 'is-placeholder')}
            aria-haspopup="dialog"
            aria-expanded={open}
          >
            <span className="date-picker__value">
              {selected ? format(selected, 'yyyy/MM/dd') : placeholder}
            </span>
            <CalendarIcon size={15} aria-hidden="true" />
          </button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          container={portalContainer}
          className="date-picker__popover"
        >
          <Calendar
            mode="single"
            locale={ja}
            selected={selected}
            defaultMonth={selected ?? minDate}
            startMonth={startMonth}
            disabled={minDate ? { before: minDate } : undefined}
            formatters={{ formatCaption: formatJapaneseCaption }}
            onSelect={handleSelect}
          />
          {!required && selected && (
            <div className="date-picker__footer">
              <Button
                variant="ghost"
                size="sm"
                className="date-picker__clear"
                onClick={() => handleSelect(undefined)}
              >
                選択をクリア
              </Button>
            </div>
          )}
        </PopoverContent>
      </Popover>
      {required && (
        <input
          className="date-picker__validator"
          type="text"
          name={name}
          value={value}
          required
          tabIndex={-1}
          aria-hidden="true"
          onChange={() => {}}
          onFocus={() => triggerRef.current?.focus()}
        />
      )}
    </div>
  )
}
