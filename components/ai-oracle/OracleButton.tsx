"use client"

import { ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Brain, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface OracleButtonProps {
  children: ReactNode
  className?: string
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  aiAccent?: boolean
  icon?: boolean
  fullWidth?: boolean
  href?: string
}

export function OracleButton({
  children,
  className = '',
  variant = 'primary',
  size = 'md',
  aiAccent = true,
  icon = false,
  fullWidth = false,
  href,
}: OracleButtonProps) {
  const variantClasses = {
    primary: aiAccent
      ? 'bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground shadow-md hover:shadow-lg'
      : 'bg-primary hover:bg-primary/90 text-primary-foreground shadow',
    secondary: aiAccent
      ? 'bg-gradient-to-r from-secondary/20 to-primary/20 hover:from-secondary/30 hover:to-primary/30 text-secondary border border-secondary/30'
      : 'bg-secondary hover:bg-secondary/90 text-secondary-foreground',
    ghost: 'hover:bg-primary/5 text-muted-foreground hover:text-foreground',
    outline: aiAccent
      ? 'border-primary/30 text-primary hover:bg-primary/5 hover:border-primary'
      : 'border border-input hover:border-primary',
  }
  
  const sizeClasses = {
    sm: 'h-9 px-3 text-xs',
    md: 'h-10 px-4 py-2',
    lg: 'h-11 px-8 py-6',
  }
  
  const commonClasses = cn(
    'font-medium transition-all duration-200 relative overflow-hidden group',
    fullWidth && 'w-full justify-center',
    className
  )
  
  const buttonContent = (
    <span className="flex items-center gap-2 relative z-10">
      {aiAccent && icon && (
        <Brain className="h-4 w-4 animate-pulse"></Brain>
      )}
      {children}
      {aiAccent && variant === 'primary' && (
        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1"></ChevronRight>
      )}
    </span>
  )
  
  if (href) {
    return (
      <a href={href} className="inline-flex">
        <Button
          className={cn(variantClasses[variant], sizeClasses[size], commonClasses)}
          asChild
        >
          {buttonContent}
        </Button>
      </a>
    )
  }
  
  return (
    <Button
      className={cn(variantClasses[variant], sizeClasses[size], commonClasses)}
    >
      {buttonContent}
    </Button>
  )
}