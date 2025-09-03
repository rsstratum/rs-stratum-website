export const metadata = {
  title: "R's STRATUM",
  description: "Driving cost-efficient business automation and compliance.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
