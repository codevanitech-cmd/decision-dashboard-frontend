export default function ColumnsView({ columns }) {
  if (!columns) return <p>Select a table</p>;

  return (
    <div>
      <h3>Columns</h3>
      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
          {columns.map((col) => (
            <tr key={col.name}>
              <td>{col.name}</td>
              <td>{col.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
