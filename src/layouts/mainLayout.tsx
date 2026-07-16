import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div className="min-h-screen bg-background-secondary">
      <header className="bg-background-card px-6 py-4 shadow">
        <h2 className="text-xl font-semibold text-text-primary">Determino</h2>
      </header>

      <main className="p-6">
        <Outlet />
      </main>

      <footer className="bg-background-card px-6 py-4 text-center text-text-secondary">
        Footer
      </footer>
    </div>
  );
}

export default MainLayout;
