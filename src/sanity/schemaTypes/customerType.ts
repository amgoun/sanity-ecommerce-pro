import {UsersIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

export const customerType = defineType({
  name: 'customer',
  title: 'Customer',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Full Name',
      type: 'string',
      validation: (Rule) => Rule.required().max(100),
    }),
    defineField({
      name: 'email',
      title: 'Email Address',
      type: 'string',
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: 'phone',
      title: 'Phone Number',
      type: 'string',
    }),
    defineField({
      name: 'dateOfBirth',
      title: 'Date of Birth',
      type: 'date',
    }),
    defineField({
      name: 'gender',
      title: 'Gender',
      type: 'string',
      options: {
        list: [
          {title: 'Male', value: 'male'},
          {title: 'Female', value: 'female'},
          {title: 'Other', value: 'other'},
          {title: 'Prefer not to say', value: 'prefer_not_to_say'},
        ],
      },
    }),
    defineField({
      name: 'addresses',
      title: 'Addresses',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'type',
              type: 'string',
              title: 'Address Type',
              options: {
                list: [
                  {title: 'Home', value: 'home'},
                  {title: 'Work', value: 'work'},
                  {title: 'Billing', value: 'billing'},
                  {title: 'Shipping', value: 'shipping'},
                ],
              },
            }),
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
            defineField({
              name: 'isDefault',
              type: 'boolean',
              title: 'Default Address',
              initialValue: false,
            }),
          ],
        }
      ],
    }),
    defineField({
      name: 'preferences',
      title: 'Customer Preferences',
      type: 'object',
      fields: [
        defineField({
          name: 'newsletter',
          type: 'boolean',
          title: 'Subscribe to Newsletter',
          initialValue: false,
        }),
        defineField({
          name: 'smsNotifications',
          type: 'boolean',
          title: 'SMS Notifications',
          initialValue: false,
        }),
        defineField({
          name: 'emailNotifications',
          type: 'boolean',
          title: 'Email Notifications',
          initialValue: true,
        }),
        defineField({
          name: 'language',
          type: 'string',
          title: 'Preferred Language',
          options: {
            list: [
              {title: 'English', value: 'en'},
              {title: 'Spanish', value: 'es'},
              {title: 'French', value: 'fr'},
              {title: 'German', value: 'de'},
            ],
          },
          initialValue: 'en',
        }),
      ],
    }),
    defineField({
      name: 'loyaltyPoints',
      title: 'Loyalty Points',
      type: 'number',
      initialValue: 0,
      validation: (Rule) => Rule.min(0),
    }),
    defineField({
      name: 'totalOrders',
      title: 'Total Orders',
      type: 'number',
      initialValue: 0,
      validation: (Rule) => Rule.min(0),
    }),
    defineField({
      name: 'totalSpent',
      title: 'Total Amount Spent',
      type: 'number',
      initialValue: 0,
      validation: (Rule) => Rule.min(0),
    }),
    defineField({
      name: 'lastOrderDate',
      title: 'Last Order Date',
      type: 'datetime',
    }),
    defineField({
      name: 'isActive',
      title: 'Active Customer',
      type: 'boolean',
      initialValue: true,
      description: 'Whether this customer account is active',
    }),
    defineField({
      name: 'notes',
      title: 'Customer Notes',
      type: 'text',
      rows: 3,
      description: 'Internal notes about this customer',
    }),
    defineField({
      name: 'createdAt',
      title: 'Registration Date',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      title: 'name',
      email: 'email',
      totalOrders: 'totalOrders',
      totalSpent: 'totalSpent',
      isActive: 'isActive',
    },
    prepare(selection) {
      const {title, email, totalOrders, totalSpent, isActive} = selection
      return {
        title: title,
        subtitle: `${email} • ${totalOrders} orders • $${totalSpent} • ${isActive ? 'Active' : 'Inactive'}`,
      }
    },
  },
  orderings: [
    {
      title: 'Newest Customers',
      name: 'newest',
      by: [
        {field: 'createdAt', direction: 'desc'}
      ]
    },
    {
      title: 'Name A-Z',
      name: 'nameAsc',
      by: [
        {field: 'name', direction: 'asc'}
      ]
    },
    {
      title: 'Highest Spenders',
      name: 'totalSpentDesc',
      by: [
        {field: 'totalSpent', direction: 'desc'}
      ]
    },
    {
      title: 'Most Orders',
      name: 'totalOrdersDesc',
      by: [
        {field: 'totalOrders', direction: 'desc'}
      ]
    },
  ],
})
