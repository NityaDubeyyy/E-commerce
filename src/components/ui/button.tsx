import * as React from "react"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", ...props }, ref) => {
    return (
      <button
        className={`inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D1EF70] disabled:pointer-events-none disabled:opacity-50 bg-[#D1EF70] text-[#142e23] hover:bg-[#c0e05f] hover:scale-[1.02] active:scale-[0.98] h-11 px-6 py-3 w-full cursor-pointer shadow-lg shadow-[#D1EF70]/10 ${className}`}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
