"use client"

import { ReactNode } from 'react'
import { navigationMenuTriggerStyle } from '@/components/ui/navigation-menu'
import { cn } from '@/lib/utils'
import { Brain } from 'lucide-react'

interface OracleNavLinkProps {
  children: ReactNode
  href: string
  active?: boolean
  className?: string
  icon?: ReactNode
}

export function OracleNavLink({
  children,
  href,
  active = false,
  className = '',
  icon,
}: OracleNavLinkProps) {
  return (
    <a
      href={href}
      className={cn(
        navigationMenuTriggerStyle(),
        'group flex items-center gap-2 py-1.5 px-3 rounded-md text-sm font-medium transition-all duration-200',
        active
          ? 'bg-primary/10 text-primary shadow-sm border-l-2 border-primary'
          : 'text-muted-foreground hover:text-foreground hover:bg-background hover:shadow-sm',
        className
      )}
    >
      {icon && (
        <span className={`h-4 w-4 transition-opacity ${active ? 'opacity-100' : 'opacity-70'}`}>
          {icon}
        </span>
      )}
      {children}
    </a>
  )
}

interface OracleNavGroupProps {
  title: string
  children: ReactNode
  className?: string
}

export function OracleNavGroup({
  title,
  children,
  className = '',
}: OracleNavGroupProps) {
  return (
    <div className={`space-y-1 ${className}`}>
      <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground px-3 py-2">
        <Brain className="h-3 w-3"></Brain>
        {title}
      </h3>
      {children}
    </div>
  )
}