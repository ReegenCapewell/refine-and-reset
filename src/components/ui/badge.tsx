import * as React from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  color?: 'green' | 'amber' | 'orange' | 'neutral'
}

function Badge({ className, color = 'neutral', ...props }: BadgeProps) {
  const colorMap = {
    green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    amber: 'bg-amber-50 text-amber-700 border-amber-200',
    orange: 'bg-orange-50 text-orange-700 border-orange-200',
    neutral: 'bg-[#E8DDD0] text-[#1A1A1A] border-[#C9B99A]',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-medium tracking-wide font-body',
        colorMap[color],
        className
      )}
      {...props}
    />
  )
}

export { Badge }
