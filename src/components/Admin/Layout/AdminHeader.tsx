"use client";
import React from 'react';
import { useUser, UserButton } from '@clerk/nextjs';
import { Bell, Search, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AdminHeaderProps {
  className?: string;
  title?: string;
  subtitle?: string;
}

const AdminHeader = ({ className, title, subtitle }: AdminHeaderProps) => {
  const { user } = useUser();

  return (
    <header className={cn("bg-white border-b border-gray-3 px-6 py-4", className)}>
      <div className="flex items-center justify-between">
        {/* Title Section */}
        <div className="flex-1">
          {title && (
            <div>
              <h1 className="text-2xl font-bold text-dark">{title}</h1>
              {subtitle && (
                <p className="text-sm text-dark-4 mt-1">{subtitle}</p>
              )}
            </div>
          )}
        </div>

        {/* Actions Section */}
        <div className="flex items-center space-x-3">
          {/* Search */}
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-4 w-4 h-4" />
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 border border-gray-3 rounded-full bg-gray-1 placeholder:text-dark-4 text-dark focus:ring-2 focus:ring-dark/10 focus:border-gray-4 outline-none w-56 transition-colors"
            />
          </div>

          {/* Notifications */}
          <button className="relative p-2 text-dark-4 hover:text-dark hover:bg-gray-1 rounded-xl transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red rounded-full"></span>
          </button>

          {/* Settings */}
          <button className="p-2 text-dark-4 hover:text-dark hover:bg-gray-1 rounded-xl transition-colors">
            <Settings className="w-5 h-5" />
          </button>

          {/* User Menu */}
          <div className="flex items-center space-x-3 pl-2 border-l border-gray-3">
            <div className="hidden md:block text-right">
              <div className="text-sm font-semibold text-dark">
                {user?.firstName} {user?.lastName}
              </div>
              <div className="text-xs text-dark-4">Administrator</div>
            </div>
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-8 h-8"
                }
              }}
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
