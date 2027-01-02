export default function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <span className="ik-icon-star mt-[3px] size-4 shrink-0" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}
