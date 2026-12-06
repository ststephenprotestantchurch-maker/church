import { defineField, defineType } from 'sanity';
import { CalendarIcon } from '@sanity/icons';

export const event = defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Event name',
      type: 'string',
      validation: (rule) => rule.required().max(90),
    }),
    defineField({
      name: 'start',
      title: 'Starts',
      description: 'Date and time the event begins.',
      type: 'datetime',
      options: { timeStep: 15 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'end',
      title: 'Ends (optional)',
      description: 'For events that run over several days, e.g. a conference or retreat.',
      type: 'datetime',
      options: { timeStep: 15 },
      validation: (rule) =>
        rule.custom((end, context) => {
          const start = context.document?.start;
          if (end && start && new Date(end) < new Date(start)) return 'The end must be after the start.';
          return true;
        }),
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      initialValue: "St. Stephen's Protestant Church, NAFRC Oshodi",
    }),
    defineField({
      name: 'description',
      title: 'Short description',
      description: 'One or two sentences shown on the website.',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.max(300),
    }),
    defineField({
      name: 'image',
      title: 'Picture',
      type: 'image',
      options: { hotspot: true },
    }),
  ],
  orderings: [
    { title: 'Date, newest first', name: 'startDesc', by: [{ field: 'start', direction: 'desc' }] },
    { title: 'Date, oldest first', name: 'startAsc', by: [{ field: 'start', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'title', start: 'start', media: 'image' },
    prepare({ title, start, media }) {
      const date = start
        ? new Date(start).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
        : 'No date set';
      return { title, subtitle: date, media };
    },
  },
});
