import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { client } from '@/sanity/lib/client';

export async function GET(request: NextRequest) {
  try {
    // Check if user is authenticated (you can add admin role check here)
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const period = searchParams.get('period') || '30'; // days

    // Calculate date range
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(period));

    // Fetch orders data
    const orders = await client.fetch(`
      *[_type == "order" && _createdAt >= $startDate && _createdAt <= $endDate] {
        _id,
        _createdAt,
        status,
        paymentStatus,
        pricing {
          total
        },
        items[] {
          quantity,
          price,
          total
        }
      }
    `, {
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString()
    });

    // Fetch products data
    const products = await client.fetch(`
      *[_type == "product"] {
        _id,
        title,
        price,
        stock,
        category,
        _createdAt
      }
    `);

    // Calculate metrics
    const totalRevenue = orders.reduce((sum: number, order: any) => {
      return sum + (order.pricing?.total || 0);
    }, 0);

    const totalOrders = orders.length;
    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    // Calculate previous period for comparison
    const prevStartDate = new Date(startDate);
    prevStartDate.setDate(prevStartDate.getDate() - parseInt(period));
    
    const prevOrders = await client.fetch(`
      *[_type == "order" && _createdAt >= $prevStartDate && _createdAt < $startDate] {
        pricing { total }
      }
    `, {
      prevStartDate: prevStartDate.toISOString(),
      startDate: startDate.toISOString()
    });

    const prevRevenue = prevOrders.reduce((sum: number, order: any) => {
      return sum + (order.pricing?.total || 0);
    }, 0);

    const prevOrderCount = prevOrders.length;

    // Calculate percentage changes
    const revenueChange = prevRevenue > 0 ? ((totalRevenue - prevRevenue) / prevRevenue) * 100 : 0;
    const orderChange = prevOrderCount > 0 ? ((totalOrders - prevOrderCount) / prevOrderCount) * 100 : 0;

    // Get order status distribution
    const orderStatusDistribution = orders.reduce((acc: any, order: any) => {
      const status = order.status || 'pending';
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    }, {});

    // Get low stock products
    const lowStockProducts = products.filter((product: any) => product.stock < 10);

    // Get top categories by product count
    const categoryDistribution = products.reduce((acc: any, product: any) => {
      const category = product.category || 'Uncategorized';
      acc[category] = (acc[category] || 0) + 1;
      return acc;
    }, {});

    const overview = {
      metrics: {
        totalRevenue: {
          value: totalRevenue,
          change: revenueChange,
          trend: revenueChange >= 0 ? 'up' : 'down'
        },
        totalOrders: {
          value: totalOrders,
          change: orderChange,
          trend: orderChange >= 0 ? 'up' : 'down'
        },
        averageOrderValue: {
          value: averageOrderValue,
          change: 0, // Calculate if needed
          trend: 'neutral'
        },
        totalProducts: {
          value: products.length,
          change: 0,
          trend: 'neutral'
        }
      },
      orderStatusDistribution,
      lowStockProducts: lowStockProducts.slice(0, 5), // Top 5 low stock
      categoryDistribution,
      period: parseInt(period)
    };

    return NextResponse.json({
      success: true,
      data: overview
    });

  } catch (error) {
    console.error('Error fetching analytics overview:', error);
    return NextResponse.json({
      error: 'Failed to fetch analytics data',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
