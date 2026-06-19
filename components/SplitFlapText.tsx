'use client'
import { SplitFlapChar } from './SplitFlapChar'

interface Props {
  text: string
  baseDelay?: number
  className?: string
  charClassName?: string
}

export function SplitFlapText({ text, baseDelay = 0, className = '', charClassName = '' }: Props) {
  const chars = text.split('')

  return (
    <span className={`inline-flex ${className}`}>
      {chars.map((char, i) => (
        <SplitFlapChar
          key={i}
          char={char}
          delay={baseDelay + i * 28}
          className={charClassName}
        />
      ))}
    </span>
  )
}
