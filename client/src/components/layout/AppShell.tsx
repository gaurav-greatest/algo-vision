import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

export default function AppShell() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8">
        <Outlet />
      </main>
      <footer className="border-t border-slate-800 py-8 text-center text-sm text-slate-500">
        AlgoVision — Interactive DSA Learning Platform
      </footer>
    </div>
  );
}
