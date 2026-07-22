import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 disabled:pointer-events-none disabled:opacity-50 active:scale-95",
          {
            "bg-primary-600 text-white hover:bg-primary-700 shadow-md shadow-primary-900/10 hover:shadow-primary-900/20":
              variant === "default",
            "bg-red-500 text-white hover:bg-red-650":
              variant === "destructive",
            "border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 hover:bg-stone-50 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300":
              variant === "outline",
            "bg-stone-100 dark:bg-stone-800 text-stone-900 dark:text-stone-150 hover:bg-stone-200 dark:hover:bg-stone-700":
              variant === "secondary",
            "hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300":
              variant === "ghost",
            "text-primary-600 underline-offset-4 hover:underline dark:text-primary-400":
              variant === "link",
          },
          {
            "h-10 px-4 py-2": size === "default",
            "h-9 rounded-lg px-3 text-xs": size === "sm",
            "h-12 rounded-xl px-8 text-base": size === "lg",
            "h-10 w-10": size === "icon",
          },
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
