export const metadata = { title: "Coastal Staging Studio", description: "Virtual Home Staging — Worldwide" };
import "./globals.css";
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
