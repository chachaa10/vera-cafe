import menuData from './menu.json';

export const imageUrl = (name) => `${import.meta.env.BASE_URL}images/${name}`;

export const backgroundMusic = [
  `${import.meta.env.BASE_URL}audio/ghibli-inspired-piano.mp3`,
  `${import.meta.env.BASE_URL}audio/this-summer.mp3`,
  `${import.meta.env.BASE_URL}audio/relief.mp3`,
];

const address = '1308, 1312 Gelinos St, Santa Cruz, Manila, 1008 Metro Manila';

export const cafe = {
  name: 'Vera Cafe',
  tagline: 'Slow down, Stay a while',
  description: [
    'Vera Cafe is a cozy artisanal cafe with teal walls, warm wood, books, paintings, and old-world charm.',
    'Settle in by the fireplace for slow coffee and tea, homemade comfort food, and Basque cheesecakes made with care.',
    'It is the kind of place where you feel at home and stay a little longer than planned.',
  ],
  location: 'U-belt, Manila',
  address,
  hours: ['Monday-Saturday 11:00AM-12:00AM', 'Sunday 11:00AM-11:00PM'],
  phone: '0956-816-4618',
  phoneHref: 'tel:09568164618',
  email: 'veracafe.ubelt@gmail.com',
  mapUrl:
    'https://www.google.com/maps/place/Vera+Cafe+MNL/@14.6141845,120.9849048,15.49z/data=!4m15!1m8!3m7!1s0x3397b764ff170921:0xbc03c3dd153ebf16!2sVera+Cafe+MNL!8m2!3d14.6137711!4d120.9879527!10e5!16s%2Fg%2F11zgf6jrqq!3m5!1s0x3397b764ff170921:0xbc03c3dd153ebf16!8m2!3d14.6137711!4d120.9879527!16s%2Fg%2F11zgf6jrqq?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D',
};

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(cafe.address)}&output=embed`;

export const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/veracafemnl', icon: 'facebook' },
  { label: 'Instagram', href: 'https://www.instagram.com/veracafemnl/', icon: 'instagram' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@veracafeph', icon: 'tiktok' },
];

export const heroPhoto = {
  src: imageUrl('hero.webp'),
  alt: 'Arched mirrors and wooden tables lit by warm brass lamps',
};

export const aboutPhoto = {
  src: imageUrl('about-fireplace.webp'),
  alt: 'A glowing fireplace between upholstered chairs in the teal lounge',
};

export const galleryPhotos = [
  {
    src: imageUrl('gallery-1.webp'),
    alt: 'Wooden chairs and a pendant light against a teal wall',
  },
  {
    src: imageUrl('gallery-2.webp'),
    alt: 'Figurines and glassware on a wooden sideboard',
  },
  {
    src: imageUrl('gallery-3.webp'),
    alt: 'A row of wooden stools beneath a wall light',
  },
  {
    src: imageUrl('gallery-4.webp'),
    alt: 'Cafe counter with arched shelving and wooden bar stools',
  },
  {
    src: imageUrl('gallery-5.webp'),
    alt: 'Cafe dining room with patterned flooring and pendant lights',
  },
];

export const { featuredItems, menuCategories, orderingGuide } = menuData;
