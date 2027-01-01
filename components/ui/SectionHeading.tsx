import React from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={`max-w-2xl ${isCenter ? "mx-auto text-center" : "text-left"}`}
    >
      <span
        className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${
          isDark
            ? "bg-white/10 text-white border border-white/15"
            : "bg-crimson-soft text-crimson"
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            isDark ? "bg-crimson" : "bg-crimson"
          }`}
        />
        {eyebrow}
      </span>

      <h2
        className={`mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl ${
          isDark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-3.5 text-base leading-relaxed sm:text-lg ${
            isDark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
