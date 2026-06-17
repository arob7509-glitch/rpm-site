import { defineField, defineType } from 'sanity'

export const projectSchema = defineType({
  name: 'project',
  title: 'Project / Case Study',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 80 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'client',
      title: 'Client Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Brand Film', value: 'brand-film' },
          { title: 'Fundraising Campaign', value: 'fundraising-campaign' },
          { title: 'Documentary', value: 'documentary' },
          { title: 'Supplier Story', value: 'supplier-story' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'featured',
      title: 'Featured on Homepage',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'thumbnail',
      title: 'Thumbnail Image',
      type: 'image',
      options: { hotspot: true },
      description: '16:9 ratio, minimum 1200×675px',
    }),
    defineField({
      name: 'vimeoId',
      title: 'Vimeo Video ID',
      type: 'string',
      description: 'The numeric ID from the Vimeo URL, e.g. 123456789',
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short Description (1 sentence)',
      type: 'text',
      rows: 2,
      description: 'Used on grid cards. Keep under 120 characters.',
      validation: (Rule) => Rule.required().max(160),
    }),
    defineField({
      name: 'challenge',
      title: 'The Challenge',
      type: 'text',
      rows: 4,
      description: 'What the client needed to accomplish and why it was difficult.',
    }),
    defineField({
      name: 'approach',
      title: 'Our Approach',
      type: 'text',
      rows: 4,
      description: 'Creative and strategic decisions — the thinking, not the production process.',
    }),
    defineField({
      name: 'result',
      title: 'The Result',
      type: 'text',
      rows: 4,
      description: 'Quantified outcome or impact. If no metric, use the best client quote.',
    }),
    defineField({
      name: 'clientLogoUrl',
      title: 'Client Logo URL',
      type: 'url',
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published Date',
      type: 'date',
      validation: (Rule) => Rule.required(),
    }),
  ],
  orderings: [
    {
      title: 'Published Date, Newest First',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'client',
      media: 'thumbnail',
    },
  },
})
