import {BasketIcon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const productType = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  icon: BasketIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Product Title',
      type: 'string',
      validation: (Rule) => Rule.required().max(100),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Product Description',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'price',
      title: 'Regular Price',
      type: 'number',
      validation: (Rule) => Rule.required().min(0),
    }),
    defineField({
      name: 'discountedPrice',
      title: 'Discounted Price',
      type: 'number',
      validation: (Rule) => Rule.min(0),
    }),
    defineField({
      name: 'sku',
      title: 'SKU',
      type: 'string',
      description: 'Stock Keeping Unit - unique product identifier',
    }),
    defineField({
      name: 'stock',
      title: 'Stock Quantity',
      type: 'number',
      initialValue: 0,
      validation: (Rule) => Rule.min(0),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: {type: 'productCategory'},
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'brand',
      title: 'Brand',
      type: 'reference',
      to: {type: 'brand'},
    }),
    defineField({
      name: 'images',
      title: 'Product Images',
      type: 'object',
      fields: [
        defineField({
          name: 'thumbnails',
          title: 'Thumbnail Images',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'image',
              options: {
                hotspot: true,
              },
              fields: [
                defineField({
                  name: 'alt',
                  type: 'string',
                  title: 'Alternative text',
                })
              ]
            })
          ],
          validation: (Rule) => Rule.min(1).max(10),
        }),
        defineField({
          name: 'previews',
          title: 'Preview Images',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'image',
              options: {
                hotspot: true,
              },
              fields: [
                defineField({
                  name: 'alt',
                  type: 'string',
                  title: 'Alternative text',
                })
              ]
            })
          ],
          validation: (Rule) => Rule.min(1).max(10),
        }),
      ],
    }),
    defineField({
      name: 'features',
      title: 'Product Features',
      type: 'object',
      fields: [
        defineField({
          name: 'gender',
          title: 'Gender',
          type: 'string',
          options: {
            list: [
              {title: 'Men', value: 'men'},
              {title: 'Women', value: 'women'},
              {title: 'Unisex', value: 'unisex'},
            ],
          },
        }),
        defineField({
          name: 'sizes',
          title: 'Available Sizes',
          type: 'array',
          of: [{type: 'string'}],
        }),
        defineField({
          name: 'colors',
          title: 'Available Colors',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({
                  name: 'name',
                  type: 'string',
                  title: 'Color Name',
                }),
                defineField({
                  name: 'hex',
                  type: 'string',
                  title: 'Hex Code',
                  validation: (Rule) => Rule.regex(/^#[0-9A-F]{6}$/i, {
                    name: 'hex color',
                    invert: false
                  }),
                }),
              ],
            })
          ],
        }),
      ],
    }),
    defineField({
      name: 'specifications',
      title: 'Product Specifications',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'name',
              type: 'string',
              title: 'Specification Name',
            }),
            defineField({
              name: 'value',
              type: 'string',
              title: 'Specification Value',
            }),
          ],
        })
      ],
    }),
    defineField({
      name: 'reviews',
      title: 'Reviews',
      type: 'array',
      of: [{type: 'reference', to: {type: 'review'}}],
    }),
    defineField({
      name: 'averageRating',
      title: 'Average Rating',
      type: 'number',
      initialValue: 0,
      validation: (Rule) => Rule.min(0).max(5),
    }),
    defineField({
      name: 'totalReviews',
      title: 'Total Reviews',
      type: 'number',
      initialValue: 0,
      validation: (Rule) => Rule.min(0),
    }),
    defineField({
      name: 'isFeatured',
      title: 'Featured Product',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'isOnSale',
      title: 'On Sale',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
    // Business Logic Fields
    defineField({
      name: 'salesCount',
      title: 'Total Sales Count',
      type: 'number',
      initialValue: 0,
      validation: (Rule) => Rule.min(0),
      description: 'Automatically updated based on orders',
    }),
    defineField({
      name: 'isBestSeller',
      title: 'Manual Best Seller',
      type: 'boolean',
      initialValue: false,
      description: 'Manually promote as best seller (overrides automatic calculation)',
    }),
    defineField({
      name: 'isNewArrival',
      title: 'Manual New Arrival',
      type: 'boolean',
      initialValue: false,
      description: 'Manually promote as new arrival (overrides automatic calculation)',
    }),
    defineField({
      name: 'promotionPriority',
      title: 'Promotion Priority',
      type: 'number',
      initialValue: 0,
      validation: (Rule) => Rule.min(0).max(100),
      description: 'Higher numbers appear first in promotions (0-100)',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'images.thumbnails.0',
      price: 'price',
      discountedPrice: 'discountedPrice',
    },
    prepare(selection) {
      const {title, media, price, discountedPrice} = selection
      const displayPrice = discountedPrice ? `$${discountedPrice}` : `$${price}`
      return {
        title: title,
        media: media,
        subtitle: displayPrice,
      }
    },
  },
  orderings: [
    {
      title: 'Price: Low to High',
      name: 'priceAsc',
      by: [
        {field: 'price', direction: 'asc'}
      ]
    },
    {
      title: 'Price: High to Low',
      name: 'priceDesc',
      by: [
        {field: 'price', direction: 'desc'}
      ]
    },
    {
      title: 'Newest First',
      name: 'newest',
      by: [
        {field: 'publishedAt', direction: 'desc'}
      ]
    },
  ],
})
