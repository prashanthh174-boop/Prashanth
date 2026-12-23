// All the words, videos and images on the site live here.
// To change the site, edit this file only.

const yt = (id, title) => ({ type: 'youtube', id, title });
const drive = (id, title) => ({ type: 'drive', id, title });
const insta = (id, cover, title) => ({ type: 'instagram', id, cover, title });

const OLD = 'https://pr4xh.base44.app';
const FR = 'https://framerusercontent.com';

window.SITE = {
  heroVideo: FR + '/assets/TZU0jrreuItHXczy2WA5ZrsEsQ.mp4',

  // Fill these two in and they appear on the site and the resume.
  email: '',
  location: '',

  links: [
    ['LinkedIn', 'https://www.linkedin.com/in/prashanth-h-91abba284/'],
    ['Instagram', 'https://www.instagram.com/pr4xhmntz/'],
    ['YouTube', 'https://www.youtube.com/@pr4xhant'],
  ],

  brands: ['Zenoti', 'Titan', 'Sonata', 'Flipkart', 'Myntra', 'Redmi', 'CMF', 'Sony Television'],

  glance: [
    ['Current role', 'Creative Designer, Zenoti'],
    ['Specialises in', 'Short & long form, motion, AI video'],
    ['Main software', 'Premiere Pro, After Effects, Photoshop, DaVinci Resolve'],
    ['Work mode', 'Remote + on-site for shoots'],
  ],

  work: [
    { key: 'brand', label: 'Brand Films', note: 'Brand films, product stories and short-form cuts for Zenoti.', shape: 'wide', items: [
      yt('zhy2V24tIB8', 'Zenoti — i26 Sizzle Wrap Reel'),
      yt('Y4s_IYoMGmg', 'Living Thread v3'),
      yt('s8PiGb8qNqk', 'Growth Diaries — Book Launch Trailer'),
      yt('mIwv3cvuBEk', 'The Glam House — Testimonial'),
    ] },
    { key: 'short', label: 'Short Form', note: 'High-retention vertical edits for Reels and Shorts.', shape: 'tall', items: [
      yt('6Z5WRknHXhg', 'Microgreens: 40x More Nutritious?'),
      yt('fAR_zCHjRkE', 'What It Costs to Start an Agribusiness'),
      yt('hD1vtyOLaZw', 'Hidden Indian Superfoods'),
      yt('3cByt8Fqol4', 'Short Form 04'),
      yt('RjiJ8IAz-M8', 'Short Form 05'),
      yt('zPqeWkIjOeQ', 'MI'),
      yt('-SAitkUyQ0w', 'Sonata'),
      yt('ARoWIDYesPc', 'MI 2'),
    ] },
    { key: 'motion', label: 'Motion', note: 'SaaS, app UI and character motion graphics.', shape: 'tall', items: [
      insta('DcqpXSmyCQE', OLD + '/reels/reel-01.jpg', 'SaaS Motion'),
      insta('DZC5tBHMNa4', OLD + '/reels/reel-02.jpg', 'App UI Motion'),
      insta('DW6WsRUjNzc', OLD + '/reels/reel-03.jpg', 'Character Animation'),
      insta('DV--gfHkifD', OLD + '/reels/reel-04.jpg', 'UI Motion'),
    ] },
    { key: 'ai', label: 'AI Videos', note: 'Generated and refined with AI tools, from concept and prompt to final polish.', shape: 'wide', items: [
      drive('1FzDhWVehCXSW4zmnlVIGir6vjvxfDAwX', 'AI Film'),
      drive('1YsaTW0gqTdXBhPGUjvE2gO_HUV8Q596L', 'Ordinary Fit Young Man'),
      drive('1kAvV3r2wPKYW13QOLOlnXwtDUFfYkluO', 'Tattooed Barber'),
      drive('1hVk1hkiej2waFEnjJqVnn9GQZ81ETliD', 'Medspa — Dolly Zoom'),
      drive('1kfk2vGEV2obN8WnoG30uPwAVxDLNTCd4', 'Medspa — Dolly Zoom Rotate'),
      drive('10X4grCVln-foXV0Oa6J4RVymhpbbltry', 'Medspa — Crane Rotate'),
      drive('1pQEG5z98oF3GCAAYI-PtJbkDgNOdQ9O7', 'Medspa — Drill Dolly'),
      drive('11DUKI35Eaik2zJH4q7UjDiL6hQj1_me_', 'Cinematic Low Angle'),
      drive('1wAJXDftSSxNrW-J7LGrAXzYgFVMYWD4r', 'Salon — Rack Focus'),
      drive('1qTry2YREtG7weDK2sGqxJSYf1k81sXrM', 'Spa — Round Table Orbit'),
    ] },
    { key: 'long', label: 'Long Form', note: 'Documentary, podcast and talking-head edits, from raw clips to final output.', shape: 'wide', items: [
      yt('yk_CyUY702k', 'Inside a 50-Acre Polyhouse Farm'),
      yt('brNN5Wlytnk', 'Supari Farming in Shivamogga'),
      yt('foWa-Q3xnuU', 'Start Organic Farming Today — Ryan Fernando'),
      yt('Itz7QvsqJsU', 'Green Revolution — Padma Shri Subhash Palekar'),
      yt('T9gPjWqu8eY', 'Pomegranate Farming Masterclass'),
      yt('2WsXrkFz7sA', 'Building an Agri Startup to ₹58 Crore'),
      yt('TnwWrbQmMc4', 'The Village Farming Made Rich'),
      yt('4oQQqWPpNdk', '5 Organic Vegetables You Are Ignoring'),
      yt('9A_fkhoIVL8', '13 Profitable Agriculture Business Ideas'),
    ] },
  ],

  gallery: [
    ...['o2kfSHzqFqt4XfXhQGZMIxez0', 'MRPXkGzmn5uKsHs197t1ruCIxxQ', 'AkRuryBfViIQKEL58kIKMzsBM6Q', 'cpAI0gHboSf8RkT9qtEW4kRKE']
      .map((n) => ({ src: `${FR}/images/${n}.jpg?width=1080&height=1080`, title: 'Graphic design' })),
    ...['U3UGKvHt7vmUJ3AfEnekKOALPg', 'AZhFPrKhQxY8g6rok6QMzpkbcJk', 'S21LjPmYtvUy5o47xKf6njKeapY', 'RHFUeybR2UprpXqFgCFRZENCrE']
      .map((n) => ({ src: `${FR}/images/${n}.png?width=600&height=750`, title: 'AI image' })),
    ...['y0YtPMJruHZ8hH1ATi4sfx5VWrg', 'rqQgtJm8yoW2cxeO6CJr4PT6c', 'Mqu0P3AknId7w7AKgmMjVeXhhU', 'fqnZkCstbFmr1qZrTbObcDHHaxk']
      .map((n) => ({ src: `${FR}/images/${n}.png?width=400&height=500`, title: 'AI image' })),
  ],

  experience: [
    { role: 'Creative Designer', company: 'Zenoti', when: 'Jul 2026 – Present', text: 'SaaS product videos, event highlights, customer testimonials and beauty & wellness marketing content, using motion graphics, AI creative tools and efficient post-production.' },
    { role: 'Video Editor', company: 'Agriplast Tech India', when: 'Oct 2024 – Jun 2026', text: 'Led long-form podcasts, documentaries and high-volume short-form content, with advanced sound design and structured post-production.' },
    { role: 'Video Editor', company: 'Ripple Links', when: 'Jan 2024 – Aug 2024', text: 'Branded content for Titan, Sonata, Flipkart, Myntra, Redmi and CMF digital campaigns.' },
    { role: 'Video Editor', company: 'Pepper Media', when: 'Aug 2023 – Jan 2024', text: 'Broadcast and digital projects for Sony Television, improving picture quality, audio clarity and production standards.' },
  ],

  services: [
    ['Video Editing', 'Precise cutting, fast-paced storytelling, color grading and clean visual flow, long and short form.'],
    ['Motion Graphics', 'Shapes, overlays, icons and animation that add clarity, pacing and story.'],
    ['AI-Assisted Workflows', 'Video, image and audio generation with ChatGPT, Gemini, Sora, Midjourney, Ideogram and Higgsfield.'],
    ['Podcast & Audio Post', 'Multi-camera edits and teaser cutdowns, optimized for clarity, pacing and engagement.'],
    ['Camera & Production', 'Camera work for podcasts, interviews and on-set shoots, plus behind-the-scenes photography.'],
  ],

  process: [
    ['Setup', 'Organise media, sync audio, trim, correct and grade.'],
    ['Rough cut', 'Build the story, pacing and flow for on-time delivery.'],
    ['Motion', 'Add motion graphics and animation layers for clarity.'],
    ['Design', 'Posters, thumbnails and creative assets.'],
    ['On set', 'Camera for podcasts, interviews and shoots.'],
  ],

  tools: [
    ['Pr', 'Premiere Pro', 'Editing'], ['Ae', 'After Effects', 'Motion graphics'], ['Ps', 'Photoshop', 'Retouching'],
    ['Ai', 'Illustrator', 'Vector design'], ['Dr', 'DaVinci Resolve', 'Color grading'], ['Au', 'Audition', 'Audio'],
    ['Fl', 'FL Studio', 'Music'], ['Gp', 'ChatGPT', 'Ideas & scripts'], ['Gm', 'Gemini', 'AI video & research'], ['Cl', 'Claude', 'Writing & workflows'],
  ],

};
