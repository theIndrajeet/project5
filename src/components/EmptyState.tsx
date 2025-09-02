// Cursor: Empty state component
import { Button } from '@/components/ui/button'
import { LucideIcon } from 'lucide-react'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  message: string
  actionLabel?: string
  onAction?: () => void
  className?: string
}

export function EmptyState({ 
  icon: Icon,
  title,
  message,
  actionLabel,
  onAction,
  className = ""
}: EmptyStateProps) {
  return (
    <div className={`text-center py-12 ${className}`}>
      <Icon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
      <h3 className="heading-3 text-gray-600 mb-2">{title}</h3>
      <p className="small-text text-gray-500 mb-6 max-w-md mx-auto">
        {message}
      </p>
      {actionLabel && onAction && (
        <Button 
          onClick={onAction}
          className="bg-teal-green hover:bg-teal-green/90"
        >
          {actionLabel}
        </Button>
      )}
    </div>
  )
}
