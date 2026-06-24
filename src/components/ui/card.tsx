import * as React from "react"

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={`rounded-[32px] border border-[rgba(0,255,213,0.08)] bg-[#051611] p-8 text-white shadow-2xl transition-all duration-300 hover:border-[rgba(0,255,213,0.25)] hover:shadow-[0_20px_45px_rgba(0,255,213,0.04)] ${className}`}
    {...props}
  />
))
Card.displayName = "Card"

export { Card }
