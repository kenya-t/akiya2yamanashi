import { useEffect, useRef } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react'
import { DayPicker } from 'react-day-picker'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const navButtonClass =
  'pointer-events-auto inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md border border-border bg-background p-0 text-primary transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-disabled:pointer-events-none aria-disabled:opacity-40'

function CalendarChevron({ className, orientation = 'left', ...props }) {
  const Icon =
    orientation === 'left'
      ? ChevronLeft
      : orientation === 'right'
        ? ChevronRight
        : orientation === 'up'
          ? ChevronUp
          : ChevronDown

  return <Icon className={cn('size-4', className)} aria-hidden="true" {...props} />
}

function CalendarDayButton({ className, day, modifiers, ...props }) {
  const ref = useRef(null)

  useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])

  const isSelectedSingle =
    modifiers.selected &&
    !modifiers.range_start &&
    !modifiers.range_end &&
    !modifiers.range_middle

  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      data-day={day.isoDate}
      data-selected-single={isSelectedSingle || undefined}
      data-today={modifiers.today || undefined}
      data-outside={modifiers.outside || undefined}
      className={cn(
        'size-8 rounded-md p-0 text-sm font-normal tabular-nums',
        'data-[today=true]:bg-secondary data-[today=true]:font-semibold data-[today=true]:text-primary',
        'data-[outside=true]:text-muted-foreground/60',
        'data-[selected-single=true]:bg-primary data-[selected-single=true]:font-semibold data-[selected-single=true]:text-primary-foreground data-[selected-single=true]:hover:bg-primary/90 data-[selected-single=true]:hover:text-primary-foreground',
        'disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40',
        className,
      )}
      {...props}
    />
  )
}

export function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  components,
  ...props
}) {
  return (
    <DayPicker
      data-slot="calendar"
      showOutsideDays={showOutsideDays}
      className={cn('bg-popover p-3', className)}
      classNames={{
        root: 'w-fit',
        months: 'relative flex flex-col gap-4 sm:flex-row',
        month: 'flex w-full flex-col gap-3',
        nav: 'pointer-events-none absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1',
        button_previous: navButtonClass,
        button_next: navButtonClass,
        month_caption: 'flex h-7 w-full items-center justify-center px-8',
        caption_label: 'text-sm font-semibold text-foreground select-none',
        month_grid: 'w-full border-collapse',
        weekdays: 'flex',
        weekday: 'w-8 flex-1 text-center text-xs font-medium text-muted-foreground select-none',
        week: 'mt-1.5 flex w-full',
        day: 'relative flex-1 p-0 text-center text-sm select-none',
        outside: 'text-muted-foreground',
        disabled: 'text-muted-foreground opacity-40',
        hidden: 'invisible',
        ...classNames,
      }}
      components={{
        Chevron: CalendarChevron,
        DayButton: CalendarDayButton,
        ...components,
      }}
      {...props}
    />
  )
}
