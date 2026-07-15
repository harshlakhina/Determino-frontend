import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white px-6 py-4 shadow">
        <h2 className="text-xl font-semibold">Determino</h2>
      </header>

      <main className="p-6">
        <Outlet />
      </main>

      <footer className="bg-white px-6 py-4 text-center">Footer</footer>
    </div>
  );
}

export default MainLayout;
