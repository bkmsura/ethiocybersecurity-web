import "./styles.css";

export function App() {
  return (
    <main className="app-shell">
      <iframe
        className="dashboard-frame"
        src={`${import.meta.env.BASE_URL}prototype.html`}
        title="Ethiocybersecurity threat defense dashboard"
      />
    </main>
  );
}
