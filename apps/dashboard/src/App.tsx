import React, { useState } from "react";

export default function App() {
  const [phone, setPhone] = useState("+614...");
  const [result, setResult] = useState<any>(null);

  async function runWaterfall() {
    const res = await fetch("http://localhost:4003/waterfall", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ msisdn: phone })
    });
    setResult(await res.json());
  }

  return (
    <div style={{ fontFamily: "Inter, system-ui, Arial", padding: 24 }}>
      <h1>TrustRail — AU Starter</h1>
      <p>Run the Trust Score Waterfall with demo signals.</p>
      <div style={{ display: "flex", gap: 8 }}>
        <input value={phone} onChange={e => setPhone(e.target.value)} style={{ padding: 8, minWidth: 240 }} />
        <button onClick={runWaterfall} style={{ padding: "8px 12px" }}>Run</button>
      </div>
      {result && (
        <pre style={{ marginTop: 16, background: "#f5f5f5", padding: 12, borderRadius: 8 }}>{JSON.stringify(result, null, 2)}</pre>
      )}
      <p style={{ marginTop: 24, opacity: .7 }}>Start services: signals(4002), policy(4003), receipts(4004), etc. Then click Run.</p>
    </div>
  );
}
