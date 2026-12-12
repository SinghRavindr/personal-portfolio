
import ScrollReveal from "@/components/effects/ScrollReveal";

interface SectionHeadingProps {
  number?: string;
  label: string;
  title: string;
  accent?: string;
  description?: string;
  centered?: boolean;
}

export default function SectionHeading({
  number,
  label,
  title,
  accent,
  description,
  centered = false,
}: SectionHeadingProps) {
  return (
    <ScrollReveal
      className={`mb-12 ${
        centered ? "text-center" : ""
      }`}
    >
      <div
        className={`mb-5 flex items-center gap-3 ${
          centered ? "justify-center" : ""
        }`}
      >
        <span className="h-px w-7 bg-violet-400/60" />

        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-violet-400">
          {number ? `${number} / ` : ""}
          {label}
        </span>
      </div>

      <h2 className="display-font text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.1] tracking-tight text-zinc-100">
        {title}
        {accent && (
          <span className="ml-2 italic text-violet-400">
            {accent}
          </span>
        )}
      </h2>

      <div
        className={`mt-5 h-[3px] w-12 rounded-full bg-gradient-to-r from-violet-600 to-violet-300 ${
          centered ? "mx-auto" : ""
        }`}
      />

      {description && (
        <p
          className={`mt-5 max-w-2xl text-sm leading-7 text-zinc-400 md:text-base ${
            centered ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}
    </ScrollReveal>
  );
}
