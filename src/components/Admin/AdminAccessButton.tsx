"use client";
import React from 'react';
import Link from 'next/link';
import { useUser } from '@clerk/nextjs';
import { BarChart3, Shield } from 'lucide-react';

const AdminAccessButton = () => {
  const { user } = useUser();

  // Simple admin check - you can enhance this with proper role-based auth
  if (!user) return null;

  return (
    <Link
      href="/admin"
      className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 group"
      title="Admin Dashboard"
    >
      <div className="flex items-center space-x-2">
        <BarChart3 className="w-5 h-5" />
        <span className="hidden group-hover:block text-sm font-medium pr-1">Admin</span>
      </div>
    </Link>
  );
};

export default AdminAccessButton;
