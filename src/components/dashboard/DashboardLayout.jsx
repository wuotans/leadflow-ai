import React from 'react';
import { Outlet } from 'react-router-dom';
import DashboardSidebar from './DashboardSidebar';
import MobileNav from './MobileNav';

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-background font-body">
      <div className="flex">
        <DashboardSidebar />
        <div className="flex-1 min-w-0">
          <MobileNav />
          <main className="p-4 sm:p-6 lg:p-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}