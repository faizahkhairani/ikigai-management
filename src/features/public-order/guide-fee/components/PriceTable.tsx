interface Props {
  title: string;
  columns: string[];
  rows: { label: string; prices: string[] }[];
}

export default function PriceTable({ title, columns, rows }: Props) {
  return (
    <div className="box overflow-hidden">
      <table className="price-table">
        <caption>{title}</caption>
        <thead>
          <tr>
            <th scope="col">Jumlah</th>
            {columns.map((c) => (
              <th key={c} scope="col">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              {row.prices.map((price, i) => (
                <td key={columns[i]} className="price">{price}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
