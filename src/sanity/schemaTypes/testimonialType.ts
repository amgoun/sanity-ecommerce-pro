import {HeartIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

export const testimonialType = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  icon: HeartIcon,
  fields: [
    defineField({
      name: 'authorName',
      title: 'Author Name',
      type: 'string',
      validation: (Rule) => Rule.required().max(100),
      description: 'Name of the person giving the testimonial',
    }),
    defineField({
      name: 'authorRole',
      title: 'Author Role/Title',
      type: 'string',
      validation: (Rule) => Rule.required().max(100),
      description: 'Job title or role of the person (e.g., "Serial Entrepreneur", "CEO")',
    }),
    defineField({
      name: 'authorImage',
      title: 'Author Photo',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
          description: 'Important for accessibility and SEO',
        })
      ],
      validation: (Rule) => Rule.required(),
      description: 'Profile photo of the person giving the testimonial',
    }),
    defineField({
      name: 'review',
      title: 'Testimonial Text',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required().min(10).max(500),
      description: 'The actual testimonial content',
    }),
    defineField({
      name: 'rating',
      title: 'Rating',
      type: 'number',
      validation: (Rule) => Rule.required().min(1).max(5),
      initialValue: 5,
      description: 'Rating from 1 to 5 stars',
    }),
    defineField({
      name: 'company',
      title: 'Company',
      type: 'string',
      description: 'Company name (optional)',
    }),
    defineField({
      name: 'isActive',
      title: 'Active',
      type: 'boolean',
      initialValue: true,
      description: 'Whether this testimonial should be displayed on the website',
    }),
    defineField({
      name: 'isFeatured',
      title: 'Featured',
      type: 'boolean',
      initialValue: false,
      description: 'Featured testimonials appear first in the carousel',
    }),
    defineField({
      name: 'sortOrder',
      title: 'Sort Order',
      type: 'number',
      initialValue: 0,
      description: 'Lower numbers appear first (0 = highest priority)',
    }),
    defineField({
      name: 'createdAt',
      title: 'Created At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      readOnly: true,
    }),
  ],
  orderings: [
    {
      title: 'Featured First, then by Sort Order',
      name: 'featuredAndSort',
      by: [
        {field: 'isFeatured', direction: 'desc'},
        {field: 'sortOrder', direction: 'asc'},
        {field: 'createdAt', direction: 'desc'}
      ]
    },
    {
      title: 'Newest First',
      name: 'createdAtDesc',
      by: [{field: 'createdAt', direction: 'desc'}]
    },
    {
      title: 'Rating (Highest First)',
      name: 'ratingDesc',
      by: [{field: 'rating', direction: 'desc'}]
    }
  ],
  preview: {
    select: {
      title: 'authorName',
      subtitle: 'authorRole',
      media: 'authorImage',
      rating: 'rating',
      isActive: 'isActive',
      isFeatured: 'isFeatured'
    },
    prepare(selection) {
      const {title, subtitle, rating, isActive, isFeatured} = selection
      const stars = '⭐'.repeat(rating || 0)
      const status = !isActive ? ' (Inactive)' : isFeatured ? ' (Featured)' : ''
      
      return {
        ...selection,
        title: `${title}${status}`,
        subtitle: `${subtitle} • ${stars} ${rating}/5`
      }
    },
  },
})
