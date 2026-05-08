export default function Welcome() {
  return (
    <div style={{ padding: 24, fontFamily: 'IBM Plex Mono, monospace', color: '#d6d9de' }}>
      <h1 style={{ fontSize: 18, marginBottom: 12 }}>welcome to artifact-shelf</h1>
      <p style={{ opacity: 0.7, lineHeight: 1.5 }}>
        Drop .jsx files into the artifacts folder and they'll appear in the sidebar.
      </p>
    </div>
  );
}
