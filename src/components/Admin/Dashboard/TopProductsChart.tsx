"use client";
import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip
} from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { formatCurrency } from '@/lib/utils';

interface TopProductsChartProps {
  data: Array<{
    title: string;
    revenue: number;
    quantity: number;
    orders: number;
  }>;
  loading?: boolean;
  className?: string;
}

const TopProductsChart = ({ data, loading = false, className }: TopProductsChartProps) => {
  if (loading) {
    return (
      <div className={`bg-white rounded-xl p-6 shadow-1 border border-gray-3 ${className}`}>
        <div className="animate-pulse">
          <div className="h-6 bg-gray-2 rounded w-48 mb-4"></div>
          <div className="h-80 bg-gray-2 rounded"></div>
        </div>
      </div>
    );
  }

  // Truncate long product names for better display
  const chartData = data.slice(0, 8).map(item => ({
    ...item,
    displayName: item.title.length > 20 ? item.title.substring(0, 20) + '...' : item.title
  }));

  const chartConfig = {
    revenue: {
      label: "Revenue",
      color: "#010101",
    },
  };

  return (
    <div className={`bg-white rounded-xl p-6 shadow-1 border border-gray-3 ${className}`}>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-dark">Top Products</h3>
        <p className="text-sm text-dark-4">Best performing products by revenue</p>
      </div>
      
      <ChartContainer config={chartConfig} className="h-80">
        <BarChart 
          data={chartData} 
          margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
          layout="horizontal"
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            type="number"
            stroke="#a4a4a4"
            fontSize={12}
            tickFormatter={(value) => formatCurrency(value)}
          />
          <YAxis
            type="category"
            dataKey="displayName"
            stroke="#a4a4a4"
            fontSize={12}
            width={120}
          />
          <ChartTooltip 
            content={
              <ChartTooltipContent 
                labelFormatter={(value) => data.find(item => item.title.startsWith(value.toString().replace('...', '')))?.title || value}
                formatter={(value, name) => [
                  formatCurrency(value as number),
                  'Revenue'
                ]}
              />
            }
          />
          <Bar
            dataKey="revenue"
            fill={chartConfig.revenue.color}
            radius={[0, 4, 4, 0]}
          />
        </BarChart>
      </ChartContainer>
      
      {/* Product List */}
      <div className="mt-6 space-y-3">
        {data.slice(0, 5).map((product, index) => (
          <div key={index} className="flex items-center justify-between py-2 border-b border-gray-2 last:border-0">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-dark truncate">{product.title}</p>
              <p className="text-xs text-dark-4">{product.quantity} units sold</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-dark">{formatCurrency(product.revenue)}</p>
              <p className="text-xs text-dark-4">{product.orders} orders</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopProductsChart;
