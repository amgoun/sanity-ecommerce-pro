import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { client } from '@/sanity/lib/client';

export async function GET() {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Fetch customer data from Sanity based on Clerk user ID
    const customer = await client.fetch(`
      *[_type == "customer" && email == $email][0] {
        _id,
        name,
        email,
        phone,
        dateOfBirth,
        gender,
        addresses,
        preferences,
        loyaltyPoints,
        totalOrders,
        totalSpent,
        lastOrderDate,
        isActive,
        createdAt
      }
    `, { email: userId }); // Using userId as email for now, you might want to store Clerk user ID separately

    if (!customer) {
      return NextResponse.json({ error: 'Customer not found' }, { status: 404 });
    }

    return NextResponse.json(customer);
  } catch (error) {
    console.error('Error fetching customer data:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { name, email } = body;

    // Create new customer in Sanity
    const newCustomer = await client.create({
      _type: 'customer',
      name,
      email,
      totalOrders: 0,
      totalSpent: 0,
      loyaltyPoints: 0,
      isActive: true,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json(newCustomer);
  } catch (error) {
    console.error('Error creating customer:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { name, phone, dateOfBirth, gender, addresses, preferences } = body;

    // Update customer data in Sanity
    const updatedCustomer = await client
      .patch({ query: `*[_type == "customer" && email == $email][0]` })
      .set({
        name,
        phone,
        dateOfBirth,
        gender,
        addresses,
        preferences,
        updatedAt: new Date().toISOString()
      })
      .commit();

    return NextResponse.json(updatedCustomer);
  } catch (error) {
    console.error('Error updating customer data:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
