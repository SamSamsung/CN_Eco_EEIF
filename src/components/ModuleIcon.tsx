import {
  Backpack,
  Droplets,
  Flame,
  Recycle,
  Trees,
  Utensils,
} from 'lucide-react'
import type { ModuleTheme } from '../types'

interface ModuleIconProps {
  name: ModuleTheme['iconName']
  className?: string
  strokeWidth?: number
}

export function ModuleIcon({
  name,
  className = 'h-5 w-5',
  strokeWidth = 2,
}: ModuleIconProps) {
  switch (name) {
    case 'Trees':
      return <Trees className={className} strokeWidth={strokeWidth} />
    case 'Flame':
      return <Flame className={className} strokeWidth={strokeWidth} />
    case 'Droplets':
      return <Droplets className={className} strokeWidth={strokeWidth} />
    case 'Utensils':
      return <Utensils className={className} strokeWidth={strokeWidth} />
    case 'Backpack':
      return <Backpack className={className} strokeWidth={strokeWidth} />
    case 'Recycle':
      return <Recycle className={className} strokeWidth={strokeWidth} />
  }
}
