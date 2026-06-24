import * as React from "react"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", type, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={`flex h-11 w-full rounded-xl border border-white/10 bg-[#020b08] px-4 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#D1EF70] focus:ring-1 focus:ring-[#D1EF70] disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 ${className}`}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
