type SectionTitleProps = {
  label?: string;
  title: string;
};

const SectionTitle = ({ label, title }: SectionTitleProps) => (
  <div className="mb-10">
    {label && (
      <p className="text-xs font-medium tracking-[0.2em] uppercase text-blue-600 mb-2">
        {label}
      </p>
    )}
    <h2 className="text-3xl md:text-4xl font-bold text-gray-800">{title}</h2>
  </div>
);

export default SectionTitle;
