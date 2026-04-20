import type { SchemaTypeDefinition } from 'sanity'
import {
  localizedBlocks,
  localizedString,
  localizedStringArray,
  localizedText,
} from './schemas/localized'
import { gloveProduct } from './schemas/gloveProduct'
import { certification } from './schemas/certification'
import { factory } from './schemas/factory'
import { leadership } from './schemas/leadership'
import { article } from './schemas/article'
import { faq } from './schemas/faq'
import { homeHero } from './schemas/homeHero'
import { companyEntity } from './schemas/companyEntity'

export const schemaTypes: SchemaTypeDefinition[] = [
  // Locale helper object types (must come first)
  localizedString,
  localizedText,
  localizedStringArray,
  localizedBlocks,
  // Content types
  gloveProduct,
  certification,
  factory,
  leadership,
  article,
  faq,
  homeHero,
  companyEntity,
]
