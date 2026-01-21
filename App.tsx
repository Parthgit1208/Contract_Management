import BlueprintPage from "./pages/BlueprintPage";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Contract Management Platform</h1>
      <BlueprintPage />
      <hr />
      <Dashboard />
    </div>
  );
}
