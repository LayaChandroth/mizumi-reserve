import { useRef, useState, useCallback, ReactNode } from 'react'

interface MagneticButtonProps {
  children: ReactNode
  type?: 'button' | 'submit'
  disabled?: boolean
  style?: React.CSSProperties
  onClick?: () => void
}

export function MagneticButton({ children, type = 'button', disabled, style, onClick }: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current || disabled) return
    
    const rect = buttonRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    
    buttonRef.current.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`
  }, [disabled])

  const handleMouseLeave = useCallback(() => {
    if (!buttonRef.current) return
    buttonRef.current.style.transform = 'translate(0, 0)'
    setIsHovered(false)
  }, [])

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true)
  }, [])

  return (
    <button
      ref={buttonRef}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      style={{
        ...style,
        transform: 'translate(0, 0)',
        boxShadow: isHovered ? '0 8px 30px rgba(201, 162, 39, 0.4)' : '0 4px 15px rgba(201, 162, 39, 0.2)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.7 : 1,
      }}
    >
      {children}
    </button>
  )
}
