export const metadata = {
  title: "Alpine Air CMS",
  description: "Content management for Alpine Air Heating and Cooling",
};

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
