import { useState, useEffect, useRef } from 'react'

interface TypingOptions {
  typing?: number
  deleting?: number
  pause?: number
}

export function useTypingEffect(
  roles: string[],
  { typing = 80, deleting = 40, pause = 2000 }: TypingOptions = {  }
): string {
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!roles.length) return

    const target = roles[roleIndex % roles.length]

    const tick = () => {
      setCurrentText((prev) => {
        // ✍️ Typing
        if (!isDeleting) {
          const next = target.substring(0, prev.length + 1)

          if (next === target) {
            // pause before deleting
            timeoutRef.current = setTimeout(() => {
              setIsDeleting(true)
            }, pause)
          } else {
            timeoutRef.current = setTimeout(tick, typing)
          }

          return next
        }

        // ⌫ Deleting
        const next = target.substring(0, prev.length - 1)

        if (next === '') {
          setIsDeleting(false)
          setRoleIndex((i) => (i + 1) % roles.length)
        } else {
          timeoutRef.current = setTimeout(tick, deleting)
        }

        return next
      })
    }

    timeoutRef.current = setTimeout(tick, isDeleting ? deleting : typing)

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [isDeleting, roleIndex, roles, typing, deleting, pause])

  return currentText
}