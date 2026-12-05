export default function SectionTitle({ first, second, level = "h2", large = false }) {
  const Tag = level;
  const classes = level === "h1"
    ? "text-5xl md:text-7xl font-black tracking-tight leading-none"
    : large
      ? "max-w-4xl text-5xl md:text-7xl font-black tracking-tight leading-none"
      : "max-w-4xl text-4xl md:text-5xl font-black tracking-tight leading-none";
  return (
    <Tag className={classes}>
      {first}
      <span className="block text-violet-300">{second}</span>
    </Tag>
  );
}
