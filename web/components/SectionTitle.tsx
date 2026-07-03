type SectionTitleProps = {
  eyebrow: string;
  title: string;
};

export default function SectionTitle({ eyebrow, title }: SectionTitleProps) {
  return (
    <div className="text-center">
      <p className="text-sm uppercase tracking-[0.35em] text-[#486b5c]">
        {eyebrow}
      </p>

      <h2 className="mt-4 text-4xl font-bold text-[#1f2933]">
        {title}
      </h2>
    </div>
  );
}