"use client";
import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  Legend
} from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { formatCurrency, formatDate } from '@/lib/utils';

interface SalesChartProps {
  data: Array<{
    date: string;
    revenue: number;
    orders: number;
  }>;
  loading?: boolean;
  className?: string;
}

const SalesChart = ({ data, loading = false, className }: SalesChartProps) => {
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

  const chartConfig = {
    revenue: {
      label: "Revenue",
      color: "#010101",
    },
    orders: {
      label: "Orders",
      color: "#edcf5d",
    },
  };

  return (
    <div className={`bg-white rounded-xl p-6 shadow-1 border border-gray-3 ${className}`}>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-dark">Sales Overview</h3>
        <p className="text-sm text-dark-4">Revenue and order trends over time</p>
      </div>
      
      <ChartContainer config={chartConfig} className="h-80">
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="date"
            stroke="#a4a4a4"
            fontSize={12}
            tickFormatter={(value) => formatDate(value)}
          />
          <YAxis
            yAxisId="revenue"
            orientation="left"
            stroke="#a4a4a4"
            fontSize={12}
            tickFormatter={(value) => formatCurrency(value)}
          />
          <YAxis
            yAxisId="orders"
            orientation="right"
            stroke="#a4a4a4"
            fontSize={12}
          />
          <ChartTooltip 
            content={
              <ChartTooltipContent 
                labelFormatter={(value) => formatDate(value, 'long')}
                formatter={(value, name) => [
                  name === 'revenue' ? formatCurrency(value as number) : value,
                  name === 'revenue' ? 'Revenue' : 'Orders'
                ]}
              />
            }
          />
          <Legend />
          <Line
            yAxisId="revenue"
            type="monotone"
            dataKey="revenue"
            stroke={chartConfig.revenue.color}
            strokeWidth={3}
            dot={{ fill: chartConfig.revenue.color, strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, stroke: chartConfig.revenue.color, strokeWidth: 2 }}
          />
          <Line
            yAxisId="orders"
            type="monotone"
            dataKey="orders"
            stroke={chartConfig.orders.color}
            strokeWidth={3}
            dot={{ fill: chartConfig.orders.color, strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, stroke: chartConfig.orders.color, strokeWidth: 2 }}
          />
        </LineChart>
      </ChartContainer>
    </div>
  );
};

export default SalesChart;
