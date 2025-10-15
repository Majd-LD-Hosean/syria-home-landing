type Props = { id?: string; className?: string; children: React.ReactNode };
export default function Section({ id, className, children }: Props) {
  return (
    <section id={id} className={className ?? ""}>
      <div className="container-1100 py-14 md:py-24">{children}</div>
    </section>
  );
}
