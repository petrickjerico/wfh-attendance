import { useState } from "react";
import "./App.css";
import Button from "./shared/components/buttons/button";
import TextArea from "./shared/components/text-fields/text-area";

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
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        padding: "20px",
      }}
    >
      <div style={{ display: "flex", gap: "10px" }}>
        <Button onClick={() => callApi("/api/attendances")}>
          Get All Attendance
        </Button>
        <Button onClick={() => callApi("/api/users")}>Get All Users</Button>
      </div>
      <TextArea
        enabled={false}
        value={result}
        rows={20}
        cols={80}
        placeholder="Result will appear here"
      />
    </div>
  );
}

export default App;
