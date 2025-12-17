export default function TablesList({ tables, onSelect }) {
  return (
    <div>
      <h3>Tables</h3>
      <ul>
        {tables.map((t) => (
          <li
            key={t}
            style={{ cursor: "pointer" }}
            onClick={() => onSelect(t)}
          >
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
