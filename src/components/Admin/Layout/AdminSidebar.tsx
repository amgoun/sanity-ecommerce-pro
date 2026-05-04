"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  Menu,
  X,
  TrendingUp,
  DollarSign,
  ShoppingBag,
  ArrowLeft,
  ExternalLink
} from 'lucide-react';
import { adminNavItems } from '@/lib/admin-routes';

interface AdminSidebarProps {
  className?: string;
}

const AdminSidebar = ({ className }: AdminSidebarProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-xl shadow-1 border border-gray-3"
      >
        {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-full bg-white border-r border-gray-3 transition-all duration-300 z-40",
          isCollapsed ? "w-16" : "w-64",
          isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
          className
        )}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-3">
            {!isCollapsed && (
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-dark rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-lg text-dark">NovaShop Admin</span>
              </div>
            )}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden lg:flex p-1.5 rounded-lg hover:bg-gray-2 transition-colors"
            >
              <Menu className="w-4 h-4 text-dark-4" />
            </button>
          </div>

          {/* Back to Store Link */}
          <div className="p-4 border-b border-gray-3">
            <Link
              href="/"
              className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-dark-3 hover:bg-gray-1 hover:text-dark transition-all duration-200 group"
            >
              <ArrowLeft className="w-5 h-5 text-dark-4 group-hover:text-dark-3" />
              {!isCollapsed && (
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-sm">Back to Store</span>
                  <ExternalLink className="w-3 h-3" />
                </div>
              )}
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1">
            {adminNavItems.map((item) => {
              const isActive = pathname === item.href ||
                (item.href !== '/admin' && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className={cn(
                    "flex items-center space-x-3 px-3 py-2.5 rounded-xl transition-all duration-200 group",
                    isActive
                      ? "bg-dark text-white"
                      : "text-dark-3 hover:bg-gray-1 hover:text-dark"
                  )}
                >
                  <item.icon
                    className={cn(
                      "w-5 h-5 transition-colors flex-shrink-0",
                      isActive ? "text-white" : "text-dark-4 group-hover:text-dark-3"
                    )}
                  />
                  {!isCollapsed && (
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm">{item.title}</div>
                      {!isActive && (
                        <div className="text-xs text-dark-5 truncate">
                          {item.description}
                        </div>
                      )}
                    </div>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Quick Stats (when not collapsed) */}
          {!isCollapsed && (
            <div className="p-4 border-t border-gray-3">
              <div className="space-y-3">
                <div className="text-xs font-semibold text-dark-4 uppercase tracking-wider">
                  Quick Stats
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-green-light-6 p-3 rounded-xl">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="w-4 h-4 text-green" />
                      <div>
                        <div className="text-xs text-green font-medium">Revenue</div>
                        <div className="text-sm font-bold text-green-dark">$12.5K</div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gray-1 p-3 rounded-xl">
                    <div className="flex items-center space-x-2">
                      <ShoppingBag className="w-4 h-4 text-dark-3" />
                      <div>
                        <div className="text-xs text-dark-4 font-medium">Orders</div>
                        <div className="text-sm font-bold text-dark">142</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
