import { useState } from "react";
import "./App.css";

function App() {
  const [result, setResult] = useState("");

  const callApi = async (url: string) => {
    try {
      const res = await fetch(url);
      const data = await res.json();
      setResult(JSON.stringify(data, null, 2));
    } catch (err) {
      setResult(`Error: ${err instanceof Error ? err.message : String(err)}`);
    }
  };

  return (
    <div>
      <div>
        <button onClick={() => callApi("/api/attendances")}>
          Get All Attendance
        </button>
        <button onClick={() => callApi("/api/users")}>Get All Users</button>
      </div>
      <textarea
        readOnly
        value={result}
        rows={20}
        cols={80}
        placeholder="Result will appear here"
      />
    </div>
  );
}

export default App;
