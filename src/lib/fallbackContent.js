// Built-in content shown when the CMS is not configured or cannot be reached.
import churchFront from '../assets/img/chuch1.jpg';
import youthConf from '../assets/img/ester.jpg';
import inspection from '../assets/img/churchp.jpg';
import vigil from '../assets/img/churchoil.jpg';

const LOCATION = "St. Stephen's Protestant Church, NAFRC Oshodi";

function christmas() {
  const now = new Date();
  const year = now <= new Date(now.getFullYear(), 11, 25, 23, 59) ? now.getFullYear() : now.getFullYear() + 1;
  return {
    _id: 'fallback-christmas',
    title: 'Christmas Service',
    start: new Date(year, 11, 25, 8, 0).toISOString(),
    end: null,
    location: LOCATION,
    description: 'Bring your family, friends, and burdens — God is ready to move!',
    image: churchFront,
  };
}

export const fallbackEvents = [
  christmas(),
  {
    _id: 'fallback-vigil',
    title: 'Church Night Vigil',
    start: new Date(2025, 7, 29, 22, 0).toISOString(),
    end: null,
    location: LOCATION,
    image: vigil,
  },
  {
    _id: 'fallback-inspection',
    title: 'DC-P Inspection of Churches under ATC',
    start: new Date(2025, 7, 21).toISOString(),
    end: new Date(2025, 7, 25, 23, 59).toISOString(),
    location: LOCATION,
    image: inspection,
  },
  {
    _id: 'fallback-youth',
    title: 'DC-P National Youth Fellowship Conference',
    start: new Date(2025, 7, 14).toISOString(),
    end: new Date(2025, 7, 18, 23, 59).toISOString(),
    location: LOCATION,
    image: youthConf,
  },
];

export const fallbackNextEvent = fallbackEvents[0];

export const fallbackPosts = [];
