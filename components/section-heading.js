export function SectionHeading({ children, subtitle, eyebrow, align = "center" }) {
  const isLeft = align === "left"
  return (
    <div className={isLeft ? "mb-10" : "text-center mb-12"}>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-2">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">{children}</h2>
      {subtitle && (
        <p className={`text-muted-foreground text-base md:text-lg ${isLeft ? "max-w-2xl" : "max-w-2xl mx-auto"}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
