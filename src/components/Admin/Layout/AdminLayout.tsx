"use client";
import React from 'react';
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';
import { cn } from '@/lib/utils';

interface AdminLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
}

const AdminLayout = ({ children, title, subtitle, className }: AdminLayoutProps) => {
  return (
    <div className="min-h-screen bg-gray-1 font-satoshi">
      {/* Sidebar */}
      <AdminSidebar />
      
      {/* Main Content */}
      <div className="lg:ml-64 transition-all duration-300">
        {/* Header */}
        <AdminHeader title={title} subtitle={subtitle} />
        
        {/* Page Content */}
        <main className={cn("p-6", className)}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
