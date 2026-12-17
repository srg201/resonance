import { cn } from "@/lib/utils"

// Resonance mark: a source dot with resonance rings. Colour comes from
// `currentColor`, so it follows the brand `text-primary` by default.
export function Logo({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={cn("size-8 text-primary", className)}
      {...props}
    >
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        <path d="M18.77 11.21A5.53 5.53 0 1 0 15.61 21.52" strokeWidth={1.81} />
        <path d="M20.53 12.83A5.53 5.53 0 0 1 18.85 20.74" strokeWidth={1.81} />
        <path d="M21.24 8.23A9.38 9.38 0 1 0 15.67 25.37" strokeWidth={2.06} />
        <path d="M23.95 11.03A9.38 9.38 0 0 1 20.40 24.28" strokeWidth={2.06} />
        <path d="M4.99 7.40A13.97 13.97 0 0 0 15.63 29.96" strokeWidth={2.88} />
        <path d="M9.02 3.90A13.97 13.97 0 0 1 11.22 2.87" strokeWidth={2.88} />
        <path d="M16.10 2.03A13.97 13.97 0 0 1 21.90 28.66" strokeWidth={2.88} />
        <circle cx="16" cy="16" r="1.34" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}
