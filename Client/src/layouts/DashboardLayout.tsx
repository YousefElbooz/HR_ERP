import { Outlet, Navigate } from 'react-router-dom';
import { AppSidebar } from '../components/layout/AppSidebar';
import { TopNavBar } from '../components/layout/TopNavBar';
import { useAuth } from '../contexts/AuthContext';

export function DashboardLayout() {
  const { token, isLoading } = useAuth();

  if (isLoading) {
    return <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-zinc-50">Loading...</div>;
  }

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="bg-zinc-950 text-zinc-50 font-sans antialiased min-h-screen flex selection:bg-indigo-500/30">
      <AppSidebar />
      <div className="flex-1 flex flex-col md:ml-[260px]">
        <TopNavBar />
        <main className="flex-1 mt-16 p-6 w-full max-w-[1440px] mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
