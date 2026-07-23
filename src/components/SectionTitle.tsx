interface SectionTitleProps {
  title: string;
  desc?: string;
}

export default function SectionTitle({ title, desc = '' }: SectionTitleProps) {
  return (
    <div className='text-center mb-10'>
      <h2 className='heading-secondary'>{title}</h2>
      {desc && <p className='text-muted-foreground text-sm max-w-xl mx-auto mt-2'>{desc}</p>}
    </div>
  );
}
