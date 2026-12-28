type PageHeadProps = {
  label: string;
  title: string;
  text: string;
};

export default function PageHead({
  label,
  title,
  text,
}: PageHeadProps) {
  return (
    <header className="px-[6vw] pb-[8vh] pt-[14vh] text-center">
      <p className="mb-3 text-xs tracking-[0.3em] text-tan">
        {label}
      </p>

      <h1 className="mb-4 font-display text-[clamp(28px,3.4vw,44px)] font-normal">
        {title}
      </h1>

      <p className="mx-auto max-w-[600px] leading-loose text-ink/75">
        {text}
      </p>
    </header>
  );
}
