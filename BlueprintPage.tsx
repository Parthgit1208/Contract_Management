import { useContract } from "../context/ContractContext";

export default function BlueprintPage() {
  const { blueprints, createContract } = useContract();

  return (
    <div>
      <h2>Blueprints</h2>
      {blueprints.map(bp => (
        <div key={bp.id}>
          <strong>{bp.name}</strong>
          <button onClick={() => createContract(bp)} style={{ marginLeft: 10 }}>
            Create Contract
          </button>
        </div>
      ))}
    </div>
  );
}
