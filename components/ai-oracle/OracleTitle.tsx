"use client"

import { ReactNode } from 'react'
import { Brain } from 'lucide-react'

interface OracleTitleProps {
  children: ReactNode
  className?: string
  level?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  decorative?: boolean
  aiAccent?: boolean
}

export function OracleTitle({
  children,
  className = '',
  level = 'h2',
  decorative = true,
  aiAccent = true,
}: OracleTitleProps) {
  const baseClasses = 'font-bold relative'
  const levelClasses = {
    h1: 'text-4xl md:text-5xl',
    h2: 'text-3xl md:text-4xl',
    h3: 'text-2xl md:text-3xl',
    h4: 'text-xl md:text-2xl',
    h5: 'text-lg md:text-xl',
    h6: 'text-base md:text-lg',
  }
  
  const accentClasses = aiAccent
    ? 'bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent'
    : ''
  
  const Tag = level
  
  return (
    <Tag className={`${baseClasses} ${levelClasses[level]} ${accentClasses} ${className}`}>
      {decorative && (
        <span className="relative z-10">
          {aiAccent && (
            <span className="inline-flex items-center gap-2">
              <Brain className="h-6 w-6 text-primary animate-pulse" />
              {children}
            </span>
          )}
          {!aiAccent && children}
        </span>
      )}
      {!decorative && children}
      {decorative && (
        <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-primary/60 to-accent/60 rounded-full transform -skew-x-12"></span>
      )}
    </Tag>
  )
}