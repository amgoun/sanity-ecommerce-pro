import { defineType, defineField, defineArrayMember } from 'sanity'
import { CogIcon } from '@sanity/icons'

export const siteSettingsType = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  icon: CogIcon,
  groups: [
    { name: 'hero', title: '🎯 Hero Section', default: true },
  ],
  fields: [
    // ── Hero type selector ────────────────────────────────────────────────
    defineField({
      name: 'heroType',
      title: 'Hero Section Type',
      type: 'string',
      group: 'hero',
      options: {
        list: [
          { title: 'Default  —  Carousel + Side Panels', value: 'default' },
          { title: 'Video  —  Full-Width Video Background', value: 'video' },
          { title: 'Slider  —  Classic Full-Width Swiper', value: 'slider' },
          { title: 'Fixed Image  —  Static Background', value: 'fixed' },
        ],
        layout: 'radio',
      },
      initialValue: 'default',
      validation: (Rule) => Rule.required(),
    }),

    // ── DEFAULT type: no extra fields ──────────────────────────────────────
    defineField({
      name: 'defaultNote',
      title: 'ℹ️ Default Hero',
      type: 'string',
      group: 'hero',
      readOnly: true,
      initialValue: 'The Default hero uses the hardcoded carousel slides. No extra configuration needed.',
      hidden: ({ document }) => document?.heroType !== 'default',
    }),

    // ── VIDEO type fields ─────────────────────────────────────────────────

    // Video source selector
    defineField({
      name: 'videoSource',
      title: 'Video Source',
      type: 'string',
      group: 'hero',
      description: 'Choose how to provide the background video.',
      options: {
        list: [
          { title: '🔗  External URL  (paste an .mp4 link)', value: 'url' },
          { title: '⬆️  Upload to Sanity  (store video in your project)', value: 'upload' },
        ],
        layout: 'radio',
      },
      initialValue: 'url',
      hidden: ({ document }) => document?.heroType !== 'video',
    }),

    // Option 1 — external URL
    defineField({
      name: 'videoUrl',
      title: 'Video URL (.mp4)',
      type: 'url',
      group: 'hero',
      description: 'Paste a publicly accessible .mp4 URL (e.g. from your CDN or cloud storage).',
      hidden: ({ document }) =>
        document?.heroType !== 'video' || document?.videoSource === 'upload',
    }),

    // Option 2 — Sanity file upload
    defineField({
      name: 'videoFile',
      title: 'Upload Video File',
      type: 'file',
      group: 'hero',
      description: 'Upload an .mp4 video directly to Sanity. Recommended size: under 20 MB.',
      options: {
        accept: 'video/mp4,video/webm,video/*',
      },
      hidden: ({ document }) =>
        document?.heroType !== 'video' || document?.videoSource !== 'upload',
    }),
    defineField({
      name: 'videoTitle',
      title: 'Headline',
      type: 'string',
      group: 'hero',
      initialValue: 'Discover Our New Collection',
      hidden: ({ document }) => document?.heroType !== 'video',
    }),
    defineField({
      name: 'videoSubtitle',
      title: 'Sub-headline',
      type: 'text',
      rows: 2,
      group: 'hero',
      initialValue: 'Explore our latest arrivals with exclusive discounts up to 30% off.',
      hidden: ({ document }) => document?.heroType !== 'video',
    }),
    defineField({
      name: 'videoCtaLabel',
      title: 'Primary CTA Label',
      type: 'string',
      group: 'hero',
      initialValue: 'Shop Now',
      hidden: ({ document }) => document?.heroType !== 'video',
    }),
    defineField({
      name: 'videoCtaHref',
      title: 'Primary CTA Link',
      type: 'string',
      group: 'hero',
      initialValue: '/shop',
      hidden: ({ document }) => document?.heroType !== 'video',
    }),

    // ── SLIDER type fields ────────────────────────────────────────────────
    defineField({
      name: 'sliderSlides',
      title: 'Slides',
      type: 'array',
      group: 'hero',
      hidden: ({ document }) => document?.heroType !== 'slider',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'slide',
          title: 'Slide',
          fields: [
            defineField({
              name: 'badge',
              title: 'Badge Text',
              type: 'string',
              initialValue: 'New Arrival',
            }),
            defineField({
              name: 'title',
              title: 'Headline',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 2,
            }),
            defineField({
              name: 'image',
              title: 'Product / Hero Image',
              type: 'image',
              options: { hotspot: true },
            }),
            defineField({
              name: 'backgroundColor',
              title: 'Background Color',
              type: 'string',
              description: 'CSS hex color, e.g. #E5EAF4',
              initialValue: '#E5EAF4',
            }),
            defineField({
              name: 'accentColor',
              title: 'Accent Color',
              type: 'string',
              description: 'Used for badge background and CTA button. CSS hex, e.g. #3C50E0',
              initialValue: '#3C50E0',
            }),
            defineField({
              name: 'ctaLabel',
              title: 'CTA Button Label',
              type: 'string',
              initialValue: 'Shop Now',
            }),
            defineField({
              name: 'ctaHref',
              title: 'CTA Button Link',
              type: 'string',
              initialValue: '/shop',
            }),
          ],
          preview: {
            select: { title: 'title', badge: 'badge', media: 'image' },
            prepare({ title, badge, media }) {
              return { title: title || 'Untitled slide', subtitle: badge, media }
            },
          },
        }),
      ],
      validation: (Rule) => Rule.min(1).error('Add at least one slide.'),
    }),

    // ── FIXED IMAGE type fields ───────────────────────────────────────────
    defineField({
      name: 'fixedImage',
      title: 'Background Image',
      type: 'image',
      group: 'hero',
      options: { hotspot: true },
      description: 'Full-width background image. Leave blank for the default decorative gradient.',
      hidden: ({ document }) => document?.heroType !== 'fixed',
    }),
    defineField({
      name: 'fixedTitle',
      title: 'Headline',
      type: 'string',
      group: 'hero',
      initialValue: 'Discover Our New Collection',
      hidden: ({ document }) => document?.heroType !== 'fixed',
    }),
    defineField({
      name: 'fixedSubtitle',
      title: 'Sub-headline',
      type: 'text',
      rows: 2,
      group: 'hero',
      initialValue: 'Explore our latest arrivals with exclusive discounts up to 30% off.',
      hidden: ({ document }) => document?.heroType !== 'fixed',
    }),
    defineField({
      name: 'fixedCtaLabel',
      title: 'Primary CTA Label',
      type: 'string',
      group: 'hero',
      initialValue: 'Shop Now',
      hidden: ({ document }) => document?.heroType !== 'fixed',
    }),
    defineField({
      name: 'fixedCtaHref',
      title: 'Primary CTA Link',
      type: 'string',
      group: 'hero',
      initialValue: '/shop',
      hidden: ({ document }) => document?.heroType !== 'fixed',
    }),
  ],

  preview: {
    select: { heroType: 'heroType' },
    prepare({ heroType }) {
      const labels: Record<string, string> = {
        default: 'Default (Carousel)',
        video: 'Video Background',
        slider: 'Classic Slider',
        fixed: 'Fixed Image',
      }
      return {
        title: 'Site Settings',
        subtitle: `Hero: ${labels[heroType] ?? heroType ?? 'not set'}`,
      }
    },
  },
})
