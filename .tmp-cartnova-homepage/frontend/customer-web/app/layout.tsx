import "./globals.css";
export const metadata = { title: "CartNova: Everything You Love, One Place" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;600;700&family=Source+Serif+4:wght@600&display=swap" /></head><body>{children}</body></html>);
}
