import React, { useEffect } from 'react';
import { STUDIO_URL } from '../lib/sanity';

/** /admin simply forwards church admins to the hosted Sanity Studio. */
const Admin = () => {
  useEffect(() => {
    if (STUDIO_URL) window.location.replace(STUDIO_URL);
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-6 text-center text-cream">
      <div>
        <p className="eyebrow !text-gold">Admin</p>
        <h1 className="heading mt-5 text-4xl">
          {STUDIO_URL ? 'Opening the church dashboard…' : 'The admin dashboard has not been set up yet.'}
        </h1>
        {STUDIO_URL && (
          <a href={STUDIO_URL} className="btn btn-primary mt-8">
            Continue
          </a>
        )}
      </div>
      <></>
    </div>
  );
};

export default Admin;
