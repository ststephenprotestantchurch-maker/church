# St. Stephen's admin dashboard (Sanity Studio)

Admins manage **events** and **blog posts** here. Changes appear on the website within about a minute of publishing.

**Dashboard:** https://ststephens-church.sanity.studio (or go to `/admin` on the website)

## For admins

**Add an event**
1. Open the dashboard and log in.
2. Click **Upcoming events**, then the **+** (pencil) button.
3. Fill in the name, start date and time, optional end date (for multi-day events), location, a short description and a picture.
4. Click **Publish**.

The homepage countdown always shows the next upcoming event. Events move to **Past events** automatically once they are over.

**Write a blog post**
1. Click **Blog posts**, then **+**.
2. Add a title, then click **Generate** next to *Web address*.
3. Add a cover picture, a short summary, the author and the content. In the content editor, use **+** to insert pictures or a highlighted **Bible verse**.
4. Click **Publish**. Posts with a future publish date stay hidden until that date, so you can schedule them.

Nothing appears on the website until you click **Publish**. Unpublished changes are saved as drafts.

**Add another admin:** go to https://www.sanity.io/manage → *St Stephens Protestant Church* → **Members** → **Invite members**, and give them the *Editor* role (or *Administrator* if they should also manage people).

## For developers

- Project ID `ghd133hp`, dataset `production` (publicly readable; only published content is served).
- Run locally: `npm install`, then `npm run dev` (http://localhost:3333).
- After changing the forms in `schemaTypes/`, publish them with `npm run deploy`.
- The website reads content through `src/lib/sanity.js`. If Sanity can't be reached, it falls back to `src/lib/fallbackContent.js`.
- A new website domain must be allowed to read content: `npx sanity cors add https://your-domain`.
- Requires Node.js 20.19 or newer.
