import * as React from "react"

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className = "", ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={`flex min-h-[80px] w-full rounded-xl border border-white/10 bg-[#020b08] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#D1EF70] focus:ring-1 focus:ring-[#D1EF70] disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 ${className}`}
        {...props}
      />
    )
  }
)
Textarea.displayName = "Textarea"

export { Textarea }
