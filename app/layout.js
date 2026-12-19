export const metadata = {
  title: "Dice Game",
  description: "A provably fair dice game",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          background: "#0f212e",
          color: "#ffffff",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {children}
      </body>
    </html>
  );
}
