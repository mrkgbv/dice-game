export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "16px",
        padding: "24px",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "2.5rem", margin: 0 }}>Dice Game</h1>
      <p style={{ color: "#b1bad3", maxWidth: "420px" }}>
        Our site is running. Next we add accounts, a wallet and the first game.
      </p>
    </main>
  );
}
