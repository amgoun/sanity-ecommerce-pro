import {BillIcon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const orderType = defineType({
  name: 'order',
  title: 'Order',
  type: 'document',
  icon: BillIcon,
  fields: [
    defineField({
      name: 'orderNumber',
      title: 'Order Number',
      type: 'string',
      validation: (Rule) => Rule.required(),
      description: 'Unique order identifier',
    }),
    defineField({
      name: 'customer',
      title: 'Customer Information',
      type: 'object',
      fields: [
        defineField({
          name: 'name',
          type: 'string',
          title: 'Full Name',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'email',
          type: 'string',
          title: 'Email',
          validation: (Rule) => Rule.required().email(),
        }),
        defineField({
          name: 'phone',
          type: 'string',
          title: 'Phone Number',
        }),
      ],
    }),
    defineField({
      name: 'items',
      title: 'Order Items',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'product',
              type: 'reference',
              to: {type: 'product'},
              title: 'Product',
              description: 'Reference to product in Sanity (for dynamic products)',
            }),
            defineField({
              name: 'productName',
              type: 'string',
              title: 'Product Name',
              description: 'Product name (used for static/demo products without Sanity reference)',
            }),
            defineField({
              name: 'productId',
              type: 'string',
              title: 'Product ID',
              description: 'Product identifier (for static/demo products)',
            }),
            defineField({
              name: 'quantity',
              type: 'number',
              title: 'Quantity',
              validation: (Rule) => Rule.required().min(1),
            }),
            defineField({
              name: 'price',
              type: 'number',
              title: 'Unit Price',
              validation: (Rule) => Rule.required().min(0),
            }),
            defineField({
              name: 'total',
              type: 'number',
              title: 'Line Total',
              validation: (Rule) => Rule.required().min(0),
            }),
          ],
        })
      ],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'shippingAddress',
      title: 'Shipping Address',
      type: 'object',
      fields: [
        defineField({
          name: 'street',
          type: 'string',
          title: 'Street Address',
        }),
        defineField({
          name: 'city',
          type: 'string',
          title: 'City',
        }),
        defineField({
          name: 'state',
          type: 'string',
          title: 'State/Province',
        }),
        defineField({
          name: 'zipCode',
          type: 'string',
          title: 'ZIP/Postal Code',
        }),
        defineField({
          name: 'country',
          type: 'string',
          title: 'Country',
        }),
      ],
    }),
    defineField({
      name: 'billingAddress',
      title: 'Billing Address',
      type: 'object',
      fields: [
        defineField({
          name: 'street',
          type: 'string',
          title: 'Street Address',
        }),
        defineField({
          name: 'city',
          type: 'string',
          title: 'City',
        }),
        defineField({
          name: 'state',
          type: 'string',
          title: 'State/Province',
        }),
        defineField({
          name: 'zipCode',
          type: 'string',
          title: 'ZIP/Postal Code',
        }),
        defineField({
          name: 'country',
          type: 'string',
          title: 'Country',
        }),
      ],
    }),
    defineField({
      name: 'pricing',
      title: 'Order Pricing',
      type: 'object',
      fields: [
        defineField({
          name: 'subtotal',
          type: 'number',
          title: 'Subtotal',
          validation: (Rule) => Rule.required().min(0),
        }),
        defineField({
          name: 'shipping',
          type: 'number',
          title: 'Shipping Cost',
          initialValue: 0,
          validation: (Rule) => Rule.min(0),
        }),
        defineField({
          name: 'tax',
          type: 'number',
          title: 'Tax',
          initialValue: 0,
          validation: (Rule) => Rule.min(0),
        }),
        defineField({
          name: 'discount',
          type: 'number',
          title: 'Discount',
          initialValue: 0,
          validation: (Rule) => Rule.min(0),
        }),
        defineField({
          name: 'total',
          type: 'number',
          title: 'Total',
          validation: (Rule) => Rule.required().min(0),
        }),
      ],
    }),
    defineField({
      name: 'status',
      title: 'Order Status',
      type: 'string',
      options: {
        list: [
          {title: 'Pending', value: 'pending'},
          {title: 'Processing', value: 'processing'},
          {title: 'Shipped', value: 'shipped'},
          {title: 'Delivered', value: 'delivered'},
          {title: 'Cancelled', value: 'cancelled'},
          {title: 'Refunded', value: 'refunded'},
        ],
      },
      initialValue: 'pending',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'paymentStatus',
      title: 'Payment Status',
      type: 'string',
      options: {
        list: [
          {title: 'Pending', value: 'pending'},
          {title: 'Paid', value: 'paid'},
          {title: 'Failed', value: 'failed'},
          {title: 'Refunded', value: 'refunded'},
        ],
      },
      initialValue: 'pending',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'paymentMethod',
      title: 'Payment Method',
      type: 'string',
      options: {
        list: [
          {title: 'Credit Card', value: 'credit_card'},
          {title: 'PayPal', value: 'paypal'},
          {title: 'Bank Transfer', value: 'bank_transfer'},
          {title: 'Cash on Delivery', value: 'cod'},
        ],
      },
    }),
    defineField({
      name: 'shippingMethod',
      title: 'Shipping Method',
      type: 'string',
      options: {
        list: [
          {title: 'Standard Shipping', value: 'standard'},
          {title: 'Express Shipping', value: 'express'},
          {title: 'Overnight Shipping', value: 'overnight'},
        ],
      },
    }),
    defineField({
      name: 'trackingNumber',
      title: 'Tracking Number',
      type: 'string',
    }),
    defineField({
      name: 'paymentIntentId',
      title: 'Payment Intent ID',
      type: 'string',
      description: 'Stripe Payment Intent ID (for Stripe payments)',
    }),
    defineField({
      name: 'notes',
      title: 'Order Notes',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'createdAt',
      title: 'Order Date',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: 'updatedAt',
      title: 'Last Updated',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      title: 'orderNumber',
      customer: 'customer.name',
      status: 'status',
      total: 'pricing.total',
      createdAt: 'createdAt',
    },
    prepare(selection) {
      const {title, customer, status, total, createdAt} = selection
      const date = new Date(createdAt).toLocaleDateString()
      return {
        title: `Order ${title}`,
        subtitle: `${customer} • $${total} • ${status} • ${date}`,
      }
    },
  },
  orderings: [
    {
      title: 'Newest Orders',
      name: 'newest',
      by: [
        {field: 'createdAt', direction: 'desc'}
      ]
    },
    {
      title: 'Order Number',
      name: 'orderNumber',
      by: [
        {field: 'orderNumber', direction: 'desc'}
      ]
    },
    {
      title: 'Status',
      name: 'status',
      by: [
        {field: 'status', direction: 'asc'}
      ]
    },
  ],
})
