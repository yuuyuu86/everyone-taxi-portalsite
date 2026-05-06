/**
 * Design reminder: Soft Civic Notionism.
 * Section headings should be explicit, navy, and easy for first-time users to follow.
 */

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"
      }
    >
      <p className="mb-3 inline-flex rounded-full bg-[#e8f6fd] px-4 py-1.5 text-sm font-black tracking-[0.08em] text-[#135b85]">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-black leading-tight tracking-[-0.04em] text-[#102847] sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-8 text-[#415167] sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
