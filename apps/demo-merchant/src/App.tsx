import React, { useState } from "react";
import { loginWithNetwork } from "@trustrrail/sdk-web";

export default function App() {
  const [phone, setPhone] = useState("+614...");

  return (
    <div style={{ fontFamily: "Inter, system-ui, Arial", padding: 24 }}>
      <h2>Demo Merchant — Login with Network</h2>
      <div style={{ display: "flex", gap: 8 }}>
        <input value={phone} onChange={e => setPhone(e.target.value)} style={{ padding: 8, minWidth: 240 }} />
        <button onClick={() => loginWithNetwork({ phone })} style={{ padding: "8px 12px" }}>Login</button>
      </div>
      <p style={{ marginTop: 16, opacity: .7 }}>AuthZ GW stub will redirect to operator authorize URL (demo).</p>
    </div>
  );
}
