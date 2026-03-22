import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  component: () => (
    <div style={{ padding: "1rem" }}>
      <h1>About</h1>
      <p>About Tensek Electrical.</p>
    </div>
  ),
});
