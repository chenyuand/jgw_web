"use client"

import { ReactNode } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Brain } from 'lucide-react'

interface OracleCardProps {
  children: ReactNode
  title?: string
  description?: string
  className?: string
  aiAccent?: boolean
  footer?: ReactNode
  headerContent?: ReactNode
}

export function OracleCard({
  children,
  title,
  description,
  className = '',
  aiAccent = true,
  footer,
  headerContent,
}: OracleCardProps) {
  const cardClasses = aiAccent
    ? 'border-primary/20 overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-background to-card relative group'
    : 'border-border overflow-hidden bg-card'
  
  const titleClasses = aiAccent
    ? 'flex items-center gap-2 text-primary group-hover:text-accent transition-colors'
    : ''
  
  return (
    <Card className={`${cardClasses} ${className}`}>
      {aiAccent && (
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl transition-opacity duration-300 group-hover:bg-primary/10"></div>
      )}
      {aiAccent && (
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-accent/5 rounded-full blur-2xl transition-opacity duration-300 group-hover:bg-accent/10"></div>
      )}
      {title && (
        <CardHeader className="relative z-10 border-b border-border/50">
          <CardTitle className={titleClasses}>
            {aiAccent && (
              <Brain className="h-4 w-4 flex-shrink-0"></Brain>
            )}
            {title}
          </CardTitle>
          {description && (
            <CardDescription>{description}</CardDescription>
          )}
          {headerContent}
        </CardHeader>
      )}
      <CardContent className="relative z-10 pt-6">
        {children}
      </CardContent>
      {footer && (
        <CardFooter className="relative z-10 border-t border-border/50 pt-6">
          {footer}
        </CardFooter>
      )}
      {aiAccent && (
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent"></div>
      )}
    </Card>
  )
}