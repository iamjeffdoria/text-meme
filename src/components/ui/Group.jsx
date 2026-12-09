export default function Group({ title, children }) {
  return (
    <section className="border-b border-line py-5">
      <h3 className="mb-3 text-sm font-medium text-mute">{title}</h3>
      <div className="space-y-3">{children}</div>
    </section>
  );
}