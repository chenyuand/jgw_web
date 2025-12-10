"use client"

import { ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'
import { Sparkles } from 'lucide-react'

interface OracleBadgeProps {
  children: ReactNode
  variant?: 'primary' | 'accent' | 'secondary' | 'tertiary'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  aiAccent?: boolean
  icon?: boolean
}

export function OracleBadge({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  aiAccent = true,
  icon = false,
}: OracleBadgeProps) {
  const variantClasses = {
    primary: 'bg-primary/10 text-primary border-primary/20 hover:bg-primary/20',
    accent: 'bg-accent/10 text-accent border-accent/20 hover:bg-accent/20',
    secondary: 'bg-secondary/10 text-secondary border-secondary/20 hover:bg-secondary/20',
    tertiary: 'bg-tertiary/10 text-tertiary border-tertiary/20 hover:bg-tertiary/20',
  }
  
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-sm font-medium',
  }
  
  const commonClasses = 'border rounded-full transition-all duration-200 hover:shadow-sm'
  
  return (
    <Badge className={`${commonClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}>
      {aiAccent && icon && (
        <Sparkles className={`mr-1.5 h-3 w-3 flex-shrink-0 animate-pulse`}></Sparkles>
      )}
      {children}
    </Badge>
  )
}