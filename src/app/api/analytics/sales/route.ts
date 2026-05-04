import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { client } from '@/sanity/lib/client';

export async function GET(request: NextRequest) {
  try {
    // Check if user is authenticated
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const period = searchParams.get('period') || '30'; // days
    const groupBy = searchParams.get('groupBy') || 'day'; // day, week, month

    // Calculate date range
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(period));

    // Fetch orders with date grouping
    const orders = await client.fetch(`
      *[_type == "order" && _createdAt >= $startDate && _createdAt <= $endDate] {
        _id,
        _createdAt,
        status,
        paymentStatus,
        pricing {
          total,
          subtotal,
          tax,
          shipping
        },
        items[] {
          productId,
          title,
          quantity,
          price,
          total,
          product-> {
            title,
            category
          }
        }
      } | order(_createdAt asc)
    `, {
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString()
    });

    // Group sales data by time period
    const salesData = groupSalesData(orders, groupBy);
    
    // Calculate top products
    const productSales = calculateProductSales(orders);
    
    // Calculate category performance
    const categoryPerformance = calculateCategoryPerformance(orders);

    // Calculate hourly sales pattern (for today)
    const hourlySales = calculateHourlySales(orders);

    return NextResponse.json({
      success: true,
      data: {
        salesOverTime: salesData,
        topProducts: productSales.slice(0, 10),
        categoryPerformance,
        hourlySales,
        totalRevenue: orders.reduce((sum: number, order: any) => sum + (order.pricing?.total || 0), 0),
        totalOrders: orders.length,
        period: parseInt(period),
        groupBy
      }
    });

  } catch (error) {
    console.error('Error fetching sales analytics:', error);
    return NextResponse.json({
      error: 'Failed to fetch sales data',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}

function groupSalesData(orders: any[], groupBy: string) {
  const grouped: { [key: string]: { revenue: number; orders: number; date: string } } = {};

  orders.forEach(order => {
    const date = new Date(order._createdAt);
    let key: string;

    switch (groupBy) {
      case 'hour':
        key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:00`;
        break;
      case 'week':
        const weekStart = new Date(date);
        weekStart.setDate(date.getDate() - date.getDay());
        key = weekStart.toISOString().split('T')[0];
        break;
      case 'month':
        key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        break;
      default: // day
        key = date.toISOString().split('T')[0];
    }

    if (!grouped[key]) {
      grouped[key] = { revenue: 0, orders: 0, date: key };
    }

    grouped[key].revenue += order.pricing?.total || 0;
    grouped[key].orders += 1;
  });

  return Object.values(grouped).sort((a, b) => a.date.localeCompare(b.date));
}

function calculateProductSales(orders: any[]) {
  const productSales: { [key: string]: { title: string; revenue: number; quantity: number; orders: number } } = {};

  orders.forEach(order => {
    order.items?.forEach((item: any) => {
      const productId = item.productId || item.product?._id || 'unknown';
      const title = item.title || item.product?.title || 'Unknown Product';

      if (!productSales[productId]) {
        productSales[productId] = {
          title,
          revenue: 0,
          quantity: 0,
          orders: 0
        };
      }

      productSales[productId].revenue += item.total || (item.price * item.quantity);
      productSales[productId].quantity += item.quantity;
      productSales[productId].orders += 1;
    });
  });

  return Object.values(productSales)
    .sort((a, b) => b.revenue - a.revenue);
}

function calculateCategoryPerformance(orders: any[]) {
  const categoryPerformance: { [key: string]: { revenue: number; orders: number; products: Set<string> } } = {};

  orders.forEach(order => {
    order.items?.forEach((item: any) => {
      const category = item.product?.category || 'Uncategorized';

      if (!categoryPerformance[category]) {
        categoryPerformance[category] = {
          revenue: 0,
          orders: 0,
          products: new Set()
        };
      }

      categoryPerformance[category].revenue += item.total || (item.price * item.quantity);
      categoryPerformance[category].orders += 1;
      categoryPerformance[category].products.add(item.productId || item.product?._id);
    });
  });

  return Object.entries(categoryPerformance)
    .map(([category, data]) => ({
      category,
      revenue: data.revenue,
      orders: data.orders,
      products: data.products.size
    }))
    .sort((a, b) => b.revenue - a.revenue);
}

function calculateHourlySales(orders: any[]) {
  const today = new Date();
  const todayOrders = orders.filter(order => {
    const orderDate = new Date(order._createdAt);
    return orderDate.toDateString() === today.toDateString();
  });

  const hourlySales = Array.from({ length: 24 }, (_, hour) => ({
    hour: `${String(hour).padStart(2, '0')}:00`,
    revenue: 0,
    orders: 0
  }));

  todayOrders.forEach(order => {
    const hour = new Date(order._createdAt).getHours();
    hourlySales[hour].revenue += order.pricing?.total || 0;
    hourlySales[hour].orders += 1;
  });

  return hourlySales;
}
