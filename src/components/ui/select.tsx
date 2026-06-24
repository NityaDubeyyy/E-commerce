"use client";

import * as React from "react"

type SelectContextType = {
  value?: string
  onValueChange?: (value: string) => void
  open: boolean
  setOpen: (open: boolean) => void
  selectedValueLabel?: string
  setSelectedValueLabel: (label: string) => void
}

const SelectContext = React.createContext<SelectContextType | undefined>(undefined)

export function Select({
  children,
  value,
  onValueChange,
  defaultValue,
}: {
  children: React.ReactNode
  value?: string
  onValueChange?: (value: string) => void
  defaultValue?: string
}) {
  const [open, setOpen] = React.useState(false)
  const [selectedValue, setSelectedValue] = React.useState(value || defaultValue || "")
  const [selectedValueLabel, setSelectedValueLabel] = React.useState("")

  const handleValueChange = React.useCallback((val: string) => {
    setSelectedValue(val)
    if (onValueChange) {
      onValueChange(val)
    }
  }, [onValueChange])

  React.useEffect(() => {
    if (value !== undefined) {
      setSelectedValue(value)
    }
  }, [value])

  return (
    <SelectContext.Provider
      value={{
        value: selectedValue,
        onValueChange: handleValueChange,
        open,
        setOpen,
        selectedValueLabel,
        setSelectedValueLabel,
      }}
    >
      <div className="relative w-full">{children}</div>
    </SelectContext.Provider>
  )
}

export function SelectTrigger({
  className = "",
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const context = React.useContext(SelectContext)
  if (!context) throw new Error("SelectTrigger must be used within Select")

  const buttonRef = React.useRef<HTMLButtonElement>(null)

  React.useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (context.open && buttonRef.current && !buttonRef.current.contains(e.target as Node)) {
        // Handled by mouse down
      }
    }
    document.addEventListener("mousedown", handleOutsideClick)
    return () => document.removeEventListener("mousedown", handleOutsideClick)
  }, [context.open])

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={() => context.setOpen(!context.open)}
      className={`flex h-11 w-full items-center justify-between rounded-xl border border-white/10 bg-[#020b08] px-4 py-2 text-sm text-white focus:outline-none focus:border-[#D1EF70] focus:ring-1 focus:ring-[#D1EF70] transition-all duration-200 cursor-pointer ${className}`}
      {...props}
    >
      {children}
      <svg
        className={`h-4 w-4 opacity-50 transition-transform duration-200 ${context.open ? "rotate-180" : ""}`}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </button>
  )
}

export function SelectValue({
  placeholder,
}: {
  placeholder?: string
}) {
  const context = React.useContext(SelectContext)
  if (!context) throw new Error("SelectValue must be used within Select")

  return (
    <span className={context.selectedValueLabel ? "text-white" : "text-white/35"}>
      {context.selectedValueLabel || placeholder}
    </span>
  )
}

export function SelectContent({
  children,
  className = "",
}: {
  children: React.ReactNode
  className?: string
}) {
  const context = React.useContext(SelectContext)
  if (!context) throw new Error("SelectContent must be used within Select")

  const containerRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (context.open && containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setTimeout(() => context.setOpen(false), 50)
      }
    }
    document.addEventListener("mousedown", handleOutsideClick)
    return () => document.removeEventListener("mousedown", handleOutsideClick)
  }, [context.open])

  if (!context.open) return null

  return (
    <div
      ref={containerRef}
      className={`absolute z-50 mt-2 max-h-60 w-full overflow-auto rounded-xl border border-white/10 bg-[#051611] p-1 text-white shadow-xl ${className}`}
    >
      {children}
    </div>
  )
}

export function SelectItem({
  value,
  children,
  className = "",
}: {
  value: string
  children: string
  className?: string
}) {
  const context = React.useContext(SelectContext)
  if (!context) throw new Error("SelectItem must be used within Select")

  const isSelected = context.value === value

  React.useEffect(() => {
    if (isSelected && context.selectedValueLabel !== children) {
      context.setSelectedValueLabel(children)
    }
  }, [isSelected, children, context])

  const handleSelect = () => {
    context.onValueChange?.(value)
    context.setSelectedValueLabel(children)
    context.setOpen(false)
  }

  return (
    <div
      onClick={handleSelect}
      className={`relative flex w-full cursor-pointer select-none items-center rounded-lg py-2 px-3 text-sm outline-none transition-colors hover:bg-white/10 ${
        isSelected ? "bg-white/15 text-white font-semibold" : "text-white/80"
      } ${className}`}
    >
      {children}
    </div>
  )
}
