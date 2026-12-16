
export const metadata = {
  title: "CraftLink Furnishings",
  description: "Premium Furniture Marketplace",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
