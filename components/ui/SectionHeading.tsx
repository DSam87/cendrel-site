interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  id?: string;
}

export function SectionHeading({
  label,
  title,
  description,
  align = "left",
  id,
}: SectionHeadingProps) {
  const labelClasses = "text-sm uppercase tracking-[0.2em] text-[#6e2c2c]";
  const titleClasses =
    "mt-4 text-2xl font-semibold tracking-[-0.03em] md:text-3xl";
  const descClasses = "mt-4 text-base leading-7 text-[#55555c] max-w-2xl";
  const alignClasses = align === "center" ? "text-center mx-auto" : "";

  return (
    <div id={id} className={align === "center" ? "text-center" : ""}>
      <p className={labelClasses}>{label}</p>
      <h2 className={`${titleClasses} ${alignClasses}`}>{title}</h2>
      {description && (
        <p className={`${descClasses} ${alignClasses} mx-auto`}>{description}</p>
      )}
    </div>
  );
}
