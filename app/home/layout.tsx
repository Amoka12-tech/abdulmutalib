export default function HomeLayout({ children}: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row md:overflow-hidden">
      {children}
    </div>
  );
}