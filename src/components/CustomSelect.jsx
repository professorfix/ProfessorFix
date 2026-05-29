import { useEffect, useRef, useState } from 'react'

export function CustomSelect({ label, name, options, placeholder, value, onChange }) {
  const [open, setOpen] = useState(false)
  const selectRef = useRef(null)

  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (!selectRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', closeOnOutsideClick)
    return () => document.removeEventListener('mousedown', closeOnOutsideClick)
  }, [])

  const chooseOption = (option) => {
    onChange(name, option)
    setOpen(false)
  }

  return (
    <div className="custom-select" ref={selectRef}>
      {label && <span className="custom-select-label">{label}</span>}
      <button
        className={`custom-select-trigger ${open ? 'open' : ''} ${value ? '' : 'empty'}`}
        onClick={() => setOpen((current) => !current)}
        type="button"
      >
        <span>{value || placeholder}</span>
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M5.4 7.2 10 11.8l4.6-4.6 1.4 1.4-6 6-6-6 1.4-1.4Z" />
        </svg>
      </button>
      {open && (
        <div className="custom-select-menu" role="listbox">
          {placeholder && (
            <button
              className="custom-select-option muted"
              onClick={() => chooseOption('')}
              type="button"
            >
              {placeholder}
            </button>
          )}
          {options.map((option) => (
            <button
              className={`custom-select-option ${value === option ? 'selected' : ''}`}
              key={option}
              onClick={() => chooseOption(option)}
              type="button"
            >
              <span>{option}</span>
              {value === option && <strong>✓</strong>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
