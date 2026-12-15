
import "./globals.css";

export const metadata = {
  title: "CraftLink Furnishings | Luxury Furniture Marketplace",
  description:
    "Discover premium furniture and connect with trusted furniture makers on CraftLink Furnishings."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
