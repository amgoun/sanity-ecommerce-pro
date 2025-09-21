import {TagIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

export const discountCodeType = defineType({
  name: 'discountCode',
  title: 'Discount Code',
  type: 'document',
  icon: TagIcon,
  fields: [
    defineField({
      name: 'code',
      title: 'Discount Code',
      type: 'string',
      description: 'The code customers will enter (e.g., SAVE20, WELCOME10)',
      validation: (Rule) => Rule.required().max(20).uppercase(),
    }),
    defineField({
      name: 'title',
      title: 'Discount Title',
      type: 'string',
      description: 'Internal name for this discount (e.g., "Black Friday Sale", "Affiliate Partner Discount")',
      validation: (Rule) => Rule.required().max(100),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'Internal description of this discount code',
    }),
    defineField({
      name: 'discountType',
      title: 'Discount Type',
      type: 'string',
      options: {
        list: [
          {title: 'Percentage', value: 'percentage'},
          {title: 'Fixed Amount', value: 'fixed'},
          {title: 'Free Shipping', value: 'free_shipping'},
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'discountValue',
      title: 'Discount Value',
      type: 'number',
      description: 'Percentage (0-100) or fixed amount in dollars',
      validation: (Rule) => Rule.required().min(0),
      hidden: ({document}) => document?.discountType === 'free_shipping',
    }),
    defineField({
      name: 'minimumOrderAmount',
      title: 'Minimum Order Amount',
      type: 'number',
      description: 'Minimum order total required to use this code (leave empty for no minimum)',
      validation: (Rule) => Rule.min(0),
    }),
    defineField({
      name: 'maximumDiscountAmount',
      title: 'Maximum Discount Amount',
      type: 'number',
      description: 'Maximum discount amount for percentage discounts (leave empty for no limit)',
      validation: (Rule) => Rule.min(0),
      hidden: ({document}) => document?.discountType !== 'percentage',
    }),
    defineField({
      name: 'usageLimit',
      title: 'Usage Limit',
      type: 'number',
      description: 'Maximum number of times this code can be used (leave empty for unlimited)',
      validation: (Rule) => Rule.min(1),
    }),
    defineField({
      name: 'usageCount',
      title: 'Usage Count',
      type: 'number',
      description: 'Number of times this code has been used',
      initialValue: 0,
      validation: (Rule) => Rule.min(0),
      readOnly: true,
    }),
    defineField({
      name: 'userUsageLimit',
      title: 'Per User Usage Limit',
      type: 'number',
      description: 'Maximum times a single user can use this code (leave empty for unlimited)',
      validation: (Rule) => Rule.min(1),
    }),
    defineField({
      name: 'validFrom',
      title: 'Valid From',
      type: 'datetime',
      description: 'When this discount code becomes active',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'validUntil',
      title: 'Valid Until',
      type: 'datetime',
      description: 'When this discount code expires',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'isActive',
      title: 'Active',
      type: 'boolean',
      description: 'Whether this discount code is currently active',
      initialValue: true,
    }),
    defineField({
      name: 'applicableProducts',
      title: 'Applicable Products',
      type: 'object',
      fields: [
        defineField({
          name: 'type',
          title: 'Application Type',
          type: 'string',
          options: {
            list: [
              {title: 'All Products', value: 'all'},
              {title: 'Specific Products', value: 'products'},
              {title: 'Specific Categories', value: 'categories'},
              {title: 'Specific Brands', value: 'brands'},
            ],
            layout: 'radio',
          },
          initialValue: 'all',
        }),
        defineField({
          name: 'products',
          title: 'Products',
          type: 'array',
          of: [{type: 'reference', to: {type: 'product'}}],
          hidden: ({parent}) => parent?.type !== 'products',
        }),
        defineField({
          name: 'categories',
          title: 'Categories',
          type: 'array',
          of: [{type: 'reference', to: {type: 'productCategory'}}],
          hidden: ({parent}) => parent?.type !== 'categories',
        }),
        defineField({
          name: 'brands',
          title: 'Brands',
          type: 'array',
          of: [{type: 'reference', to: {type: 'brand'}}],
          hidden: ({parent}) => parent?.type !== 'brands',
        }),
      ],
    }),
    defineField({
      name: 'affiliateInfo',
      title: 'Affiliate Information',
      type: 'object',
      fields: [
        defineField({
          name: 'isAffiliateCode',
          title: 'Affiliate Code',
          type: 'boolean',
          description: 'Mark this as an affiliate discount code',
          initialValue: false,
        }),
        defineField({
          name: 'affiliateName',
          title: 'Affiliate Name',
          type: 'string',
          description: 'Name of the affiliate partner',
          hidden: ({parent}) => !parent?.isAffiliateCode,
        }),
        defineField({
          name: 'affiliateEmail',
          title: 'Affiliate Email',
          type: 'string',
          description: 'Contact email for the affiliate',
          hidden: ({parent}) => !parent?.isAffiliateCode,
        }),
        defineField({
          name: 'trackingId',
          title: 'Tracking ID',
          type: 'string',
          description: 'Unique tracking identifier for this affiliate',
          hidden: ({parent}) => !parent?.isAffiliateCode,
        }),
      ],
    }),
    defineField({
      name: 'landingPageInfo',
      title: 'Landing Page Information',
      type: 'object',
      fields: [
        defineField({
          name: 'isLandingPageCode',
          title: 'Landing Page Code',
          type: 'boolean',
          description: 'Mark this as a landing page specific discount code',
          initialValue: false,
        }),
        defineField({
          name: 'landingPageUrl',
          title: 'Landing Page URL',
          type: 'url',
          description: 'URL of the landing page where this code is promoted',
          hidden: ({parent}) => !parent?.isLandingPageCode,
        }),
        defineField({
          name: 'campaignName',
          title: 'Campaign Name',
          type: 'string',
          description: 'Name of the marketing campaign',
          hidden: ({parent}) => !parent?.isLandingPageCode,
        }),
      ],
    }),
    defineField({
      name: 'termsAndConditions',
      title: 'Terms and Conditions',
      type: 'text',
      rows: 4,
      description: 'Special terms and conditions for this discount code',
    }),
    defineField({
      name: 'createdBy',
      title: 'Created By',
      type: 'string',
      description: 'Admin who created this discount code',
    }),
    defineField({
      name: 'createdAt',
      title: 'Created At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      readOnly: true,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      code: 'code',
      discountType: 'discountType',
      discountValue: 'discountValue',
      isActive: 'isActive',
      validUntil: 'validUntil',
    },
    prepare(selection) {
      const {title, code, discountType, discountValue, isActive, validUntil} = selection
      const status = isActive ? '🟢 Active' : '🔴 Inactive'
      const discount = discountType === 'percentage' 
        ? `${discountValue}%` 
        : discountType === 'fixed' 
        ? `$${discountValue}` 
        : 'Free Shipping'
      
      const expiry = validUntil ? new Date(validUntil).toLocaleDateString() : 'No expiry'
      
      return {
        title: `${code} - ${title}`,
        subtitle: `${discount} • ${status} • Expires: ${expiry}`,
      }
    },
  },
  orderings: [
    {
      title: 'Code A-Z',
      name: 'codeAsc',
      by: [{field: 'code', direction: 'asc'}]
    },
    {
      title: 'Newest First',
      name: 'newest',
      by: [{field: 'createdAt', direction: 'desc'}]
    },
    {
      title: 'Most Used',
      name: 'mostUsed',
      by: [{field: 'usageCount', direction: 'desc'}]
    },
  ],
})
