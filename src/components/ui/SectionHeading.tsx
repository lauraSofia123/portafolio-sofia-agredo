interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  const aligns: Record<NonNullable<SectionHeadingProps["align"]>, string> = {
    left: "text-left",
    center: "text-center mx-auto",
  };

  return (
    <div className={`max-w-3xl mb-12 sm:mb-14 ${aligns[align]}`}>
      {eyebrow && (
        <span className="block text-brand text-base sm:text-lg font-semibold tracking-wider mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-4 tracking-tight leading-tight">
        {title}
      </h2>
      {description && (
        <p className="text-secondary text-base sm:text-lg leading-relaxed">{description}</p>
      )}
    </div>
  );
}