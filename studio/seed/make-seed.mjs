// Generates seed/events.ndjson with the site's existing events, for:
//   npx sanity dataset import seed/events.ndjson production --missing
// Images are uploaded from the website's own asset folder.
import { writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const img = (name) => `image@${pathToFileURL(resolve(here, '../../src/assets/img', name)).href}`;
const LOCATION = "St. Stephen's Protestant Church, NAFRC Oshodi";
// Lagos is UTC+1 all year.
const lagos = (y, m, d, h = 0, min = 0) => new Date(Date.UTC(y, m - 1, d, h - 1, min)).toISOString();

const now = new Date();
const xmasYear = now <= new Date(Date.UTC(now.getUTCFullYear(), 11, 25, 22, 59)) ? now.getUTCFullYear() : now.getUTCFullYear() + 1;

const events = [
  {
    _id: 'event-christmas-service',
    title: 'Christmas Service',
    start: lagos(xmasYear, 12, 25, 8, 0),
    description: 'Bring your family, friends, and burdens — God is ready to move!',
    image: 'chuch1.jpg',
  },
  {
    _id: 'event-night-vigil-2025',
    title: 'Church Night Vigil',
    start: lagos(2025, 8, 29, 22, 0),
    image: 'churchoil.jpg',
  },
  {
    _id: 'event-dcp-inspection-2025',
    title: 'DC-P Inspection of Churches under ATC',
    start: lagos(2025, 8, 21, 9, 0),
    end: lagos(2025, 8, 25, 17, 0),
    image: 'churchp.jpg',
  },
  {
    _id: 'event-dcp-youth-conference-2025',
    title: 'DC-P National Youth Fellowship Conference',
    start: lagos(2025, 8, 14, 9, 0),
    end: lagos(2025, 8, 18, 17, 0),
    image: 'ester.jpg',
  },
];

const lines = events.map(({ image, ...e }) =>
  JSON.stringify({
    _type: 'event',
    location: LOCATION,
    ...e,
    image: { _type: 'image', _sanityAsset: img(image) },
  })
);

writeFileSync(resolve(here, 'events.ndjson'), lines.join('\n') + '\n');
console.log(`Wrote ${lines.length} events to seed/events.ndjson`);
