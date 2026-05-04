import type {StructureResolver} from 'sanity/structure'
import {CogIcon, ImagesIcon} from '@sanity/icons'

// Fixed document ID for the siteSettings singleton
const SITE_SETTINGS_ID = 'siteSettings'

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content Management')
    .items([
      // Ecommerce Section
      S.listItem()
        .title('Ecommerce')
        .icon(() => '🛍️')
        .child(
          S.list()
            .title('Ecommerce')
            .items([
              S.documentTypeListItem('product').title('Products'),
              S.documentTypeListItem('productCategory').title('Product Categories'),
              S.documentTypeListItem('brand').title('Brands'),
              S.documentTypeListItem('review').title('Reviews'),
              S.documentTypeListItem('testimonial').title('Testimonials'),
              S.divider(),
              S.documentTypeListItem('order').title('Orders'),
              S.documentTypeListItem('customer').title('Customers'),
            ])
        ),
      
      S.divider(),
      
      // Blog Section
      S.listItem()
        .title('Blog')
        .icon(() => '📝')
        .child(
          S.list()
            .title('Blog')
            .items([
              S.documentTypeListItem('post').title('Posts'),
              S.documentTypeListItem('category').title('Blog Categories'),
              S.documentTypeListItem('author').title('Authors'),
            ])
        ),
      
      S.divider(),

      // ── Singleton: Site Settings ──────────────────────────────────────────
      // Opens the single siteSettings document directly (no list view).
      // The fixed _id "siteSettings" is what Hero/index.tsx queries for.
      S.listItem()
        .title('Site Settings')
        .icon(CogIcon)
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId(SITE_SETTINGS_ID)
            .title('Site Settings')
        ),

      // ── Singleton: Hero Section ───────────────────────────────────────────
      // Shortcut that jumps straight to the hero fields inside Site Settings.
      S.listItem()
        .title('Hero Section')
        .icon(ImagesIcon)
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId(SITE_SETTINGS_ID)
            .title('Hero Section')
            .views([
              S.view.form(),
            ])
        ),

      S.divider(),

      // Remaining auto-discovered types (excludes everything already listed above)
      ...S.documentTypeListItems().filter(
        (item) => item.getId() && ![
          'product', 'productCategory', 'brand', 'review', 'testimonial', 'order', 'customer',
          'post', 'category', 'author', 'blockContent', 'discountCode',
          'siteSettings',
        ].includes(item.getId()!),
      ),
    ])
