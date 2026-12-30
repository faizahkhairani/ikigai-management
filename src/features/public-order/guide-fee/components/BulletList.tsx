export default function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <span className="mt-[7px] size-2 shrink-0 rounded-full bg-pastel-pink-dark" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}
