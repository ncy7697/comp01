export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="pb-10 pt-8 text-center md:pb-14 md:pt-12">
      {eyebrow && (
        <div className="mb-3 text-sm font-medium text-indigo-300/80">{eyebrow}</div>
      )}
      <h1 className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-200),var(--color-indigo-200),var(--color-gray-50),var(--color-indigo-300),var(--color-gray-200))] bg-[length:200%_auto] bg-clip-text pb-4 font-nacelle text-3xl font-semibold text-transparent md:text-5xl">
        {title}
      </h1>
      {description && (
        <p className="mx-auto max-w-2xl text-lg text-indigo-200/65">{description}</p>
      )}
    </div>
  );
}
