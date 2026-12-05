import React from 'react';

const Map = () => (
  <div className="relative h-[420px] w-full overflow-hidden rounded-[2rem] ring-1 ring-ink/10">
    <iframe
      title="Map to St. Stephen's Protestant Church, NAFRC Oshodi"
      src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d203835.40117213034!2d3.2940823281250355!3d6.472971559697801!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sng!4v1736528270864!5m2!1sen!2sng"
      width="100%"
      height="100%"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="grayscale-[40%] transition duration-700 hover:grayscale-0"
    />
  </div>
);

export default Map;
