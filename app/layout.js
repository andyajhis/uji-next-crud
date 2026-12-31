export const metadata = { title: "Uji CRUD Next.js" };

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body style={{ fontFamily: "sans-serif", maxWidth: 560, margin: "2rem auto", padding: "0 1rem" }}>{children}</body>
    </html>
  );
}
