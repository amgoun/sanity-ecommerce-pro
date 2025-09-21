import type {StructureResolver} from 'sanity/structure'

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
      
      // System/Other documents
      ...S.documentTypeListItems().filter(
        (item) => item.getId() && ![
          'product', 'productCategory', 'brand', 'review', 'order', 'customer',
          'post', 'category', 'author', 'blockContent'
        ].includes(item.getId()!),
      ),
    ])
