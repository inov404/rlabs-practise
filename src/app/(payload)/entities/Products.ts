import type { CollectionConfig } from 'payload'
import { authenticated, authenticatedOrPublished } from '../shared/services/access.service'
import { slugField } from '../shared/fields/slug'

export const Products: CollectionConfig = {
  slug: 'products',
  access: {
    //create: authenticated,
    read: (args) => {
      return true
    },
    //update: authenticated,
    //delete: authenticated,
  },
    admin: {
        defaultColumns: ['title', 'isAviable', 'price', 'description', 'image', 'rating', 'category'],
        useAsTitle: 'title',
    },
  fields: [
    ...slugField('title'),
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
        name: 'isAviable',
        label: 'Aviability',
        type: 'checkbox',
        defaultValue: true,
    },
    {
        name: 'price',
        type: 'number',
        required: true,
    },
    {
        name: 'description',
        type: 'text',
        required: true,
    },
    {
        name: 'image',
        type: 'text',
        required: true,
    },
    {
        name: 'rating',
        type: 'number',
        required: true,
    },
    {
        name: 'category',
        type: 'relationship',
        relationTo: 'categories',
        required: true,
        hasMany: false,
    },
  ],
}