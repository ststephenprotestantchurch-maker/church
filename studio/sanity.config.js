import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { CalendarIcon, ClockIcon, DocumentTextIcon } from '@sanity/icons';
import { event } from './schemaTypes/event';
import { post } from './schemaTypes/post';

export const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'ghd133hp';
export const dataset = process.env.SANITY_STUDIO_DATASET || 'production';

/** Sidebar of the dashboard: upcoming / past events and blog posts. */
const structure = (S) =>
  S.list()
    .title("St. Stephen's")
    .items([
      S.listItem()
        .title('Upcoming events')
        .icon(CalendarIcon)
        .child(
          S.documentList()
            .title('Upcoming events')
            .schemaType('event')
            .filter('_type == "event" && coalesce(end, start) >= now()')
            .defaultOrdering([{ field: 'start', direction: 'asc' }])
        ),
      S.listItem()
        .title('Past events')
        .icon(ClockIcon)
        .child(
          S.documentList()
            .title('Past events')
            .schemaType('event')
            .filter('_type == "event" && coalesce(end, start) < now()')
            .defaultOrdering([{ field: 'start', direction: 'desc' }])
        ),
      S.divider(),
      S.documentTypeListItem('post').title('Blog posts').icon(DocumentTextIcon),
    ]);

export default defineConfig({
  name: 'default',
  title: "St. Stephen's Church",
  projectId,
  dataset,
  plugins: [structureTool({ structure })],
  schema: { types: [event, post] },
});
