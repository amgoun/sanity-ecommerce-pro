import { type SchemaTypeDefinition } from 'sanity'

// Blog schemas
import {blockContentType} from './blockContentType'
import {categoryType} from './categoryType'
import {postType} from './postType'
import {authorType} from './authorType'

// Ecommerce schemas
import {productType} from './productType'
import {productCategoryType} from './productCategoryType'
import {brandType} from './brandType'
import {reviewType} from './reviewType'
import {orderType} from './orderType'
import {customerType} from './customerType'
import {discountCodeType} from './discountCodeType'
import {testimonialType} from './testimonialType'
import {siteSettingsType} from './siteSettingsType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // Blog schemas
    blockContentType, 
    categoryType, 
    postType, 
    authorType,
    
    // Ecommerce schemas
    productType,
    productCategoryType,
    brandType,
    reviewType,
    orderType,
    customerType,
    discountCodeType,
    testimonialType,

    // Singleton
    siteSettingsType,
  ],
}
