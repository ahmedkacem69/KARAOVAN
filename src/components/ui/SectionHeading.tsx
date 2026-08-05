import Reveal from "./Reveal";

export default function SectionHeading({
  kicker,
  title,
  subtitle,
  align = "center",
}: {
  kicker: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  const isCenter = align === "center";
  return (
    <Reveal className={`flex flex-col gap-4 ${isCenter ? "items-center text-center" : "items-start text-left"}`}>
      <span className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-or">
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-or" />
        {kicker}
        {isCenter && <span className="h-px w-8 bg-gradient-to-l from-transparent to-or" />}
      </span>
      <h2 className="max-w-2xl font-heading text-3xl font-extrabold leading-[1.05] tracking-tight text-blanc sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-xl text-base leading-relaxed text-blanc-soft/80 sm:text-lg">{subtitle}</p>
      )}
    </Reveal>
  );
}
