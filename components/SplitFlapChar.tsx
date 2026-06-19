'use client'
import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { randomFlipSequence } from '@/lib/utils'

interface Props {
  char: string
  delay?: number
  className?: string
}

export function SplitFlapChar({ char, delay = 0, className = '' }: Props) {
  const [display, setDisplay] = useState(char)
  const [flipping, setFlipping] = useState(false)
  const prevChar = useRef(char)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (char === prevChar.current) return
    prevChar.current = char

    const seq = randomFlipSequence(char, 7)
    let i = 0

    const run = () => {
      timerRef.current = setTimeout(() => {
        setFlipping(true)
        setDisplay(seq[i])
        i++
        if (i < seq.length) {
          setFlipping(false)
          run()
        } else {
          setFlipping(false)
        }
      }, delay + i * 55)
    }

    run()
    return () => { if (timerRef.current) clearTimeout(timerRef.current) }
  }, [char, delay])

  return (
    <span
      className={`relative inline-block text-center ${className}`}
      style={{ fontVariantNumeric: 'tabular-nums' }}
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={display}
          initial={{ rotateX: -90, opacity: 0.4 }}
          animate={{ rotateX: 0, opacity: 1 }}
          transition={{ duration: 0.055, ease: 'easeOut' }}
          style={{ display: 'inline-block', transformOrigin: 'top center' }}
          className={flipping ? 'text-[#6B5C3E]' : ''}
        >
          {display === ' ' ? ' ' : display}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
