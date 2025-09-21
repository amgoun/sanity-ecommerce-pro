import {StarIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

export const reviewType = defineType({
  name: 'review',
  title: 'Product Review',
  type: 'document',
  icon: StarIcon,
  fields: [
    defineField({
      name: 'product',
      title: 'Product',
      type: 'reference',
      to: {type: 'product'},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'customerName',
      title: 'Customer Name',
      type: 'string',
      validation: (Rule) => Rule.required().max(100),
    }),
    defineField({
      name: 'customerEmail',
      title: 'Customer Email',
      type: 'string',
      validation: (Rule) => Rule.email(),
    }),
    defineField({
      name: 'rating',
      title: 'Rating',
      type: 'number',
      validation: (Rule) => Rule.required().min(1).max(5),
      description: 'Rating from 1 to 5 stars',
    }),
    defineField({
      name: 'title',
      title: 'Review Title',
      type: 'string',
      validation: (Rule) => Rule.max(200),
    }),
    defineField({
      name: 'comment',
      title: 'Review Comment',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'isVerified',
      title: 'Verified Purchase',
      type: 'boolean',
      initialValue: false,
      description: 'Whether this review is from a verified purchase',
    }),
    defineField({
      name: 'isApproved',
      title: 'Approved',
      type: 'boolean',
      initialValue: false,
      description: 'Whether this review is approved and should be displayed',
    }),
    defineField({
      name: 'helpfulVotes',
      title: 'Helpful Votes',
      type: 'number',
      initialValue: 0,
      validation: (Rule) => Rule.min(0),
    }),
    defineField({
      name: 'createdAt',
      title: 'Created At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      title: 'customerName',
      product: 'product.title',
      rating: 'rating',
      approved: 'isApproved',
    },
    prepare(selection) {
      const {title, product, rating, approved} = selection
      const stars = '★'.repeat(rating) + '☆'.repeat(5 - rating)
      return {
        title: `${title} - ${product}`,
        subtitle: `${stars} ${approved ? '✓ Approved' : '⏳ Pending'}`,
      }
    },
  },
  orderings: [
    {
      title: 'Newest First',
      name: 'newest',
      by: [
        {field: 'createdAt', direction: 'desc'}
      ]
    },
    {
      title: 'Highest Rating',
      name: 'ratingDesc',
      by: [
        {field: 'rating', direction: 'desc'}
      ]
    },
    {
      title: 'Most Helpful',
      name: 'helpfulDesc',
      by: [
        {field: 'helpfulVotes', direction: 'desc'}
      ]
    },
  ],
})
