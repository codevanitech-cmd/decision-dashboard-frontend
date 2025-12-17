const API_BASE = "http://127.0.0.1:8000";

export async function createConnection(payload) {
  const res = await fetch(`${API_BASE}/connections`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function getTables(connectionId) {
  const res = await fetch(`${API_BASE}/schemas/${connectionId}/tables`);
  return res.json();
}

export async function getColumns(connectionId, tableName) {
  const res = await fetch(
    `${API_BASE}/schemas/${connectionId}/tables/${tableName}/columns`
  );
  return res.json();
}
