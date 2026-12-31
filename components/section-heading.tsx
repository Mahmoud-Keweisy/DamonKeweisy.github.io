interface Props {
  readonly id?: string;
  readonly title: string;
  readonly note: string;
}

export function SectionHeading({ id, title, note }: Props) {
  return (
    <div className="page section-heading">
      <h2 id={id}>{title}</h2>
      <p>{note}</p>
    </div>
  );
}
