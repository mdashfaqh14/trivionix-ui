import "./globals.css";
export const metadata = { title: "Trivionix UI", icons: { icon: "data:," } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-canvas text-ink font-display">{children}</body>
    </html>
  );
}
