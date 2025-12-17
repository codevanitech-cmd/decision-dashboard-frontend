import { useState } from "react";
import ConnectionForm from "./components/ConnectionForm";
import TablesList from "./components/TablesList";
import ColumnsView from "./components/ColumnsView";
import { getTables, getColumns } from "./api/backend";

export default function App() {
  const [connectionId, setConnectionId] = useState(null);
  const [tables, setTables] = useState([]);
  const [columns, setColumns] = useState(null);

  const handleConnected = async (connId) => {
    setConnectionId(connId);
    const res = await getTables(connId);
    setTables(res.tables);
  };

  const handleTableSelect = async (table) => {
    const res = await getColumns(connectionId, table);
    setColumns(res.columns);
  };

  return (
    <div style={{ display: "flex", gap: 40, padding: 20 }}>
      <ConnectionForm onConnected={handleConnected} />
      <TablesList tables={tables} onSelect={handleTableSelect} />
      <ColumnsView columns={columns} />
    </div>
  );
}
