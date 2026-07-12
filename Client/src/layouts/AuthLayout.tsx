import { Outlet } from 'react-router-dom';

export function AuthLayout() {
  return (
    <div className="bg-zinc-950 text-zinc-50 font-sans antialiased min-h-screen flex selection:bg-indigo-500/30">
      <Outlet />
    </div>
  );
}
