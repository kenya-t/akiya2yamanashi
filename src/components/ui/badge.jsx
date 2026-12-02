import { cn } from '@/lib/utils'

export function Badge({ className, ...props }) {
  return (
    <span
      data-slot="badge"
      className={cn(
        'inline-flex w-fit shrink-0 items-center gap-1 rounded-full border border-transparent bg-secondary px-2.5 py-1 text-xs font-medium whitespace-nowrap text-secondary-foreground',
        className,
      )}
      {...props}
    />
  )
}
