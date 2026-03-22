import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: () => (
    <div style={{ padding: "1rem" }}>
      <h1>Tensek Electrical</h1>
      <p>Welcome to Tensek Electrical.</p>
    </div>
  ),
});
