"use client";
import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn, formatCurrency, formatNumber, formatPercentage } from '@/lib/utils';

interface MetricCardProps {
  title: string;
  value: number;
  change?: number;
  trend?: 'up' | 'down' | 'neutral';
  icon: LucideIcon;
  format?: 'currency' | 'number' | 'percentage';
  className?: string;
  loading?: boolean;
}

const MetricCard = ({
  title,
  value,
  change,
  trend = 'neutral',
  icon: Icon,
  format = 'number',
  className,
  loading = false
}: MetricCardProps) => {
  const formatValue = (val: number) => {
    switch (format) {
      case 'currency':
        return formatCurrency(val);
      case 'percentage':
        return formatPercentage(val);
      default:
        return formatNumber(val);
    }
  };

  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4" />;
      case 'down':
        return <TrendingDown className="w-4 h-4" />;
      default:
        return <Minus className="w-4 h-4" />;
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'up':
        return 'text-green bg-green-light-6';
      case 'down':
        return 'text-red bg-red-light-6';
      default:
        return 'text-dark-4 bg-gray-1';
    }
  };

  if (loading) {
    return (
      <div className={cn("bg-white rounded-xl p-6 shadow-1 border border-gray-3", className)}>
        <div className="animate-pulse">
          <div className="flex items-center justify-between mb-4">
            <div className="h-4 bg-gray-2 rounded w-24"></div>
            <div className="w-10 h-10 bg-gray-2 rounded-xl"></div>
          </div>
          <div className="h-8 bg-gray-2 rounded w-32 mb-2"></div>
          <div className="h-4 bg-gray-2 rounded w-20"></div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("bg-white rounded-xl p-6 shadow-1 border border-gray-3 hover:shadow-2 transition-shadow", className)}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-dark-4">{title}</h3>
        <div className="p-2 bg-gray-1 rounded-xl">
          <Icon className="w-5 h-5 text-dark-3" />
        </div>
      </div>

      <div className="space-y-2">
        <div className="text-2xl font-bold text-dark">
          {formatValue(value)}
        </div>

        {change !== undefined && (
          <div className="flex items-center space-x-1">
            <div className={cn("flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium", getTrendColor())}>
              {getTrendIcon()}
              <span>{formatPercentage(Math.abs(change))}</span>
            </div>
            <span className="text-xs text-dark-4">vs last period</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default MetricCard;
