import { defineArrayMember, defineField, defineType } from 'sanity';
import { BlockquoteIcon, DocumentTextIcon, ImageIcon } from '@sanity/icons';

export const post = defineType({
  name: 'post',
  title: 'Blog post',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required().max(120),
    }),
    defineField({
      name: 'slug',
      title: 'Web address',
      description: 'Click "Generate" to create it from the title. This becomes /blog/your-post-name.',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Publish date',
      description: 'Posts appear on the website from this date. Set a future date to schedule a post.',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'string',
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover picture',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'excerpt',
      title: 'Summary',
      description: 'A short summary shown on the blog list and in search results.',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.max(220),
    }),
    defineField({
      name: 'body',
      title: 'Content',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Heading', value: 'h2' },
            { title: 'Subheading', value: 'h3' },
            { title: 'Quote', value: 'blockquote' },
          ],
        }),
        defineArrayMember({
          type: 'image',
          icon: ImageIcon,
          options: { hotspot: true },
          fields: [
            defineField({ name: 'alt', title: 'Describe the picture (for accessibility)', type: 'string' }),
            defineField({ name: 'caption', title: 'Caption', type: 'string' }),
          ],
        }),
        defineArrayMember({
          name: 'scripture',
          title: 'Bible verse',
          type: 'object',
          icon: BlockquoteIcon,
          fields: [
            defineField({ name: 'text', title: 'Verse', type: 'text', rows: 3, validation: (rule) => rule.required() }),
            defineField({ name: 'reference', title: 'Reference', description: 'e.g. John 3:16', type: 'string' }),
          ],
          preview: {
            select: { title: 'reference', subtitle: 'text' },
            prepare: ({ title, subtitle }) => ({ title: title || 'Bible verse', subtitle }),
          },
        }),
      ],
    }),
  ],
  orderings: [{ title: 'Publish date, newest first', name: 'publishedDesc', by: [{ field: 'publishedAt', direction: 'desc' }] }],
  preview: {
    select: { title: 'title', author: 'author', date: 'publishedAt', media: 'coverImage' },
    prepare({ title, author, date, media }) {
      const d = date ? new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
      return { title, subtitle: [d, author].filter(Boolean).join(' · '), media };
    },
  },
});
