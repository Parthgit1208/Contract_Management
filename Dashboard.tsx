import { useContract } from "../context/ContractContext";

export default function Dashboard() {
  const { contracts, updateStatus } = useContract();

  return (
    <div>
      <h2>Contracts Dashboard</h2>

      {contracts.length === 0 && <p>No contracts created.</p>}

      {contracts.map(c => (
        <div key={c.id} style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}>
          <p><b>Name:</b> {c.name}</p>
          <p><b>Blueprint:</b> {c.blueprintName}</p>
          <p><b>Status:</b> {c.status}</p>

          {c.status === "CREATED" && (
            <button onClick={() => updateStatus(c.id, "APPROVED")}>Approve</button>
          )}
          {c.status === "APPROVED" && (
            <button onClick={() => updateStatus(c.id, "SENT")}>Send</button>
          )}
          {c.status === "SENT" && (
            <>
              <button onClick={() => updateStatus(c.id, "SIGNED")}>Sign</button>
              <button onClick={() => updateStatus(c.id, "REVOKED")}>Revoke</button>
            </>
          )}
          {c.status === "SIGNED" && (
            <button onClick={() => updateStatus(c.id, "LOCKED")}>Lock</button>
          )}
        </div>
      ))}
    </div>
  );
}
