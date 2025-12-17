import { useState } from "react";
import { createConnection } from "../api/backend";

export default function ConnectionForm({ onConnected }) {
  const [form, setForm] = useState({
    name: "Demo DB",
    db_type: "postgres",
    host: "localhost",
    port: 5432,
    database: "",
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const res = await createConnection(form);
    onConnected(res.connection_id);
  };

  return (
    <div>
      <h3>Connect to Database</h3>
      {Object.keys(form).map((key) => (
        <input
          key={key}
          name={key}
          placeholder={key}
          value={form[key]}
          onChange={handleChange}
          style={{ display: "block", marginBottom: 8 }}
        />
      ))}
      <button onClick={handleSubmit}>Connect</button>
    </div>
  );
}
