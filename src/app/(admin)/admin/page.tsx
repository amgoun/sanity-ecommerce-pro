"use client";
import React, { useState, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';
import { redirect } from 'next/navigation';
import { useAdminShellHeader } from '@/components/Admin/Layout/AdminDashboardShell';
import MetricCard from '@/components/Admin/Dashboard/MetricCard';
import SalesChart from '@/components/Admin/Dashboard/SalesChart';
import TopProductsChart from '@/components/Admin/Dashboard/TopProductsChart';
import { 
  DollarSign, 
  ShoppingCart, 
  Package, 
  Users,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import { ecommerceToasts } from '@/lib/toast';

interface AnalyticsData {
  metrics: {
    totalRevenue: { value: number; change: number; trend: 'up' | 'down' | 'neutral' };
    totalOrders: { value: number; change: number; trend: 'up' | 'down' | 'neutral' };
    averageOrderValue: { value: number; change: number; trend: 'up' | 'down' | 'neutral' };
    totalProducts: { value: number; change: number; trend: 'up' | 'down' | 'neutral' };
  };
  orderStatusDistribution: Record<string, number>;
  lowStockProducts: Array<{ title: string; stock: number }>;
  categoryDistribution: Record<string, number>;
}

interface SalesData {
  salesOverTime: Array<{ date: string; revenue: number; orders: number }>;
  topProducts: Array<{ title: string; revenue: number; quantity: number; orders: number }>;
}

const AdminDashboard = () => {
  const { user, isLoaded } = useUser();
  const { setHeader, resetHeader } = useAdminShellHeader();
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [salesData, setSalesData] = useState<SalesData | null>(null);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState('30');

  // Simple admin check - you can enhance this with proper role-based auth
  if (isLoaded && !user) {
    redirect('/signin');
  }

  useEffect(() => {
    if (user?.firstName) {
      setHeader({
        subtitle: `Welcome back, ${user.firstName}! Here's what's happening with your store.`,
      });
    }
    return () => resetHeader();
  }, [user?.firstName, setHeader, resetHeader]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        const analyticsResponse = await fetch(`/api/analytics/overview?period=${period}`);
        if (!analyticsResponse.ok) throw new Error('Failed to fetch analytics');
        const analyticsResult = await analyticsResponse.json();

        const salesResponse = await fetch(`/api/analytics/sales?period=${period}&groupBy=day`);
        if (!salesResponse.ok) throw new Error('Failed to fetch sales data');
        const salesResult = await salesResponse.json();

        setAnalyticsData(analyticsResult.data);
        setSalesData(salesResult.data);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        ecommerceToasts.serverError();
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [period]);

  if (!isLoaded || loading) {
    return (
      <>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[...Array(4)].map((_, i) => (
            <MetricCard
              key={i}
              title=""
              value={0}
              icon={DollarSign}
              loading={true}
            />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SalesChart data={[]} loading={true} />
          <TopProductsChart data={[]} loading={true} />
        </div>
      </>
    );
  }

  return (
    <>
      {/* Period Selector */}
      <div className="mb-6">
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-dark-3">Time Period:</span>
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="px-3 py-2 border border-gray-3 rounded-xl bg-white text-dark focus:ring-2 focus:ring-dark/10 focus:border-gray-4 outline-none"
          >
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
            <option value="365">Last year</option>
          </select>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Total Revenue"
          value={analyticsData?.metrics.totalRevenue.value || 0}
          change={analyticsData?.metrics.totalRevenue.change}
          trend={analyticsData?.metrics.totalRevenue.trend}
          icon={DollarSign}
          format="currency"
        />
        <MetricCard
          title="Total Orders"
          value={analyticsData?.metrics.totalOrders.value || 0}
          change={analyticsData?.metrics.totalOrders.change}
          trend={analyticsData?.metrics.totalOrders.trend}
          icon={ShoppingCart}
        />
        <MetricCard
          title="Average Order Value"
          value={analyticsData?.metrics.averageOrderValue.value || 0}
          change={analyticsData?.metrics.averageOrderValue.change}
          trend={analyticsData?.metrics.averageOrderValue.trend}
          icon={TrendingUp}
          format="currency"
        />
        <MetricCard
          title="Total Products"
          value={analyticsData?.metrics.totalProducts.value || 0}
          change={analyticsData?.metrics.totalProducts.change}
          trend={analyticsData?.metrics.totalProducts.trend}
          icon={Package}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <SalesChart data={salesData?.salesOverTime || []} />
        <TopProductsChart data={salesData?.topProducts || []} />
      </div>

      {/* Additional Info Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Status Distribution */}
        <div className="bg-white rounded-xl p-6 shadow-1 border border-gray-3">
          <h3 className="text-lg font-semibold text-dark mb-4">Order Status</h3>
          <div className="space-y-3">
            {analyticsData?.orderStatusDistribution && Object.entries(analyticsData.orderStatusDistribution).map(([status, count]) => (
              <div key={status} className="flex items-center justify-between">
                <span className="text-sm text-dark-3 capitalize">{status}</span>
                <span className="text-sm font-semibold text-dark">{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="bg-white rounded-xl p-6 shadow-1 border border-gray-3">
          <div className="flex items-center space-x-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-orange" />
            <h3 className="text-lg font-semibold text-dark">Low Stock Alert</h3>
          </div>
          <div className="space-y-3">
            {(analyticsData?.lowStockProducts?.length ?? 0) === 0 ? (
              <p className="text-sm text-dark-4">All products are well stocked!</p>
            ) : (
              analyticsData?.lowStockProducts?.map((product, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm text-dark-3 truncate">{product.title}</span>
                  <span className="text-sm font-semibold text-orange">{product.stock} left</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Category Distribution */}
        <div className="bg-white rounded-xl p-6 shadow-1 border border-gray-3">
          <h3 className="text-lg font-semibold text-dark mb-4">Categories</h3>
          <div className="space-y-3">
            {analyticsData?.categoryDistribution && Object.entries(analyticsData.categoryDistribution).map(([category, count]) => (
              <div key={category} className="flex items-center justify-between">
                <span className="text-sm text-dark-3">{category}</span>
                <span className="text-sm font-semibold text-dark">{count} products</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
