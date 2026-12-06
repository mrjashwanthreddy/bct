export const metadata = {
  title: "Admin Dashboard - BCT Tournament",
  description: "Admin dashboard for managing tournament registrations",
};

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}