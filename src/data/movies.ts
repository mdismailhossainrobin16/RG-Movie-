import { Movie } from '../types';

export const MOVIES_DATA: Movie[] = [
  {
    id: 'm1',
    title: 'Neon Horizon: 2099',
    poster: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600',
    banner: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200',
    rating: 8.9,
    imdbRating: '8.7',
    year: 2026,
    duration: '2h 15m',
    country: 'United States',
    badges: ['4K', 'SUB'],
    genre: ['Sci-Fi', 'Action', 'Thriller'],
    category: 'Movie',
    description: 'In a rain-slicked cyberpunk metropolis controlled by sovereign AI councils, a rogue neural hacker discovers a biological memory chip embedded in an outdated mainframe that holds the key to human liberation.',
    trailer: 'https://assets.mixkit.co/videos/preview/mixkit-futuristic-subway-station-with-neon-lights-43950-large.mp4',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-cyberpunk-futuristic-city-street-at-night-42171-large.mp4',
    director: 'Aiden Kaelen',
    language: 'English (Dual-Audio)',
    releaseDate: '2026-04-18',
    subtitles: ['English', 'Spanish', 'Japanese', 'French', 'German'],
    cast: [
      { name: 'Kaelen Vance', role: 'Sylas (The Neural Hacker)', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150' },
      { name: 'Hana Matsuri', role: 'Iris (Rebel Enforcer)', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150' },
      { name: 'Victor Vance', role: 'CEO Sterling', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150' }
    ]
  },
  {
    id: 'm2',
    title: 'Aetheria: Echoes of the Void',
    poster: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600',
    banner: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1200',
    rating: 9.3,
    imdbRating: '9.1',
    year: 2025,
    duration: '2h 42m',
    country: 'United Kingdom',
    badges: ['4K', 'DUB'],
    genre: ['Sci-Fi', 'Adventure'],
    category: 'Movie',
    description: 'An elite astronomical research team launches into the deep event-horizon of a newly materialized quantum wormhole, only to face localized temporal fluctuations that manifest their deepest psychological traumas.',
    trailer: 'https://assets.mixkit.co/videos/preview/mixkit-tunnel-of-futuristic-blue-lights-31804-large.mp4',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-glowing-particles-background-vj-loop-42845-large.mp4',
    director: 'Christopher Vance',
    language: 'English',
    releaseDate: '2025-11-20',
    subtitles: ['English', 'Korean', 'Mandarin', 'Arabic'],
    cast: [
      { name: 'David Aris', role: 'Dr. John Brandt', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150' },
      { name: 'Jessica Vance', role: 'Lt. Sarah Vance', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150' }
    ]
  },
  {
    id: 'm3',
    title: 'Shadows in the Deep',
    poster: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=600',
    banner: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200',
    rating: 7.8,
    imdbRating: '7.5',
    year: 2024,
    duration: '1h 56m',
    country: 'Canada',
    badges: ['HD', 'SUB'],
    genre: ['Adventure', 'Thriller'],
    category: 'Movie',
    description: 'A deep-sea saturation salvage operation takes a terrifying turn when a deep-crust seismic rupture triggers the awakening of a prehistoric, bio-luminescent predatory threat in the Mariana Trench.',
    trailer: 'https://assets.mixkit.co/videos/preview/mixkit-going-down-a-slide-underwater-in-first-person-41887-large.mp4',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-underwater-sun-rays-in-slow-motion-41888-large.mp4',
    director: 'James Cameron Thorne',
    language: 'English',
    releaseDate: '2024-07-04',
    subtitles: ['English', 'Spanish', 'Portuguese'],
    cast: [
      { name: 'Marcus Steel', role: 'Chief Diver Jax', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=150' },
      { name: 'Elena Rostov', role: 'Dr. Clara Reed', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150' }
    ]
  },
  {
    id: 'm4',
    title: 'The Haunting of Hollow Manor',
    poster: 'https://images.unsplash.com/photo-1505635552518-3448ff116af3?q=80&w=600',
    banner: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=1200',
    rating: 8.2,
    imdbRating: '7.9',
    year: 2025,
    duration: '2h 05m',
    country: 'Ireland',
    badges: ['HD', 'SUB'],
    genre: ['Horror', 'Thriller'],
    category: 'Movie',
    description: 'When a family inherits a historic gothic manor in the Irish countryside, they uncover a Victorian occult chamber sealed behind plaster walls, unleashing an atmospheric terror that feeds on grief.',
    trailer: 'https://assets.mixkit.co/videos/preview/mixkit-cold-fog-rising-above-the-forest-48598-large.mp4',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-silhouette-of-a-creepy-castle-at-night-with-moon-and-clouds-48597-large.mp4',
    director: 'Oisín Byrne',
    language: 'English',
    releaseDate: '2025-10-31',
    subtitles: ['English', 'Spanish', 'Italian'],
    cast: [
      { name: 'Cillian Murphy Ross', role: 'Arthur Hollow', avatar: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=150' },
      { name: 'Saoirse Dun', role: 'Margaret Hollow', avatar: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=150' }
    ]
  },
  {
    id: 'm5',
    title: 'Chrono-Shift (Season 1)',
    poster: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600',
    banner: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=1200',
    rating: 9.1,
    imdbRating: '8.9',
    year: 2026,
    duration: '8 Episodes',
    country: 'United States',
    badges: ['4K', 'SUB'],
    genre: ['Sci-Fi', 'Action', 'Thriller'],
    category: 'TV Series',
    description: 'A timeline-enforcement operative becomes a fugitive when he violates protocols to save his sister from a devastating incident, fracturing history and spawning rogue alternate realities.',
    trailer: 'https://assets.mixkit.co/videos/preview/mixkit-matrix-style-green-falling-code-numbers-loop-42861-large.mp4',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-abstract-glowing-digital-connection-lines-42848-large.mp4',
    director: 'Zackary Stone',
    language: 'English',
    releaseDate: '2026-03-12',
    subtitles: ['English', 'Spanish', 'Japanese', 'Hindi'],
    episodes: [
      { id: 'e1', title: 'Episode 1: The Splinter Point', duration: '52m', thumbnail: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=300' },
      { id: 'e2', title: 'Episode 2: Echoes in the Dust', duration: '48m', thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=300' },
      { id: 'e3', title: 'Episode 3: The Paradox Engine', duration: '55m', thumbnail: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=300' },
      { id: 'e4', title: 'Episode 4: Timelines Collide', duration: '50m', thumbnail: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=300' }
    ],
    cast: [
      { name: 'Alexander Grey', role: 'Leo Mercer', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150' },
      { name: 'Emily Blunt Wood', role: 'Vera Cross', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150' }
    ]
  },
  {
    id: 'm6',
    title: 'Spirit of the Blade: Ronin Rising',
    poster: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=600',
    banner: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1200',
    rating: 9.4,
    imdbRating: '9.3',
    year: 2025,
    duration: '24 Episodes',
    country: 'Japan',
    badges: ['HD', 'SUB', 'DUB'],
    genre: ['Adventure', 'Action', 'Romance'],
    category: 'Anime',
    description: 'In a mythological steampunk Edo-period Japan, an outcast young blacksmith discovers his lineage traces back to a legendary dragon-slaying swordsman, setting off a journey of vengeance, honor, and destiny.',
    trailer: 'https://assets.mixkit.co/videos/preview/mixkit-traditional-oriental-bamboo-forest-with-mist-49033-large.mp4',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-samurai-sword-slicing-atmospheric-vfx-42862-large.mp4',
    director: 'Shinkai Takahara',
    language: 'Japanese (Subbed & Dubbed)',
    releaseDate: '2025-01-15',
    subtitles: ['English', 'Spanish', 'German', 'Italian'],
    episodes: [
      { id: 'e1', title: 'Episode 1: The Spark of Ignition', duration: '24m', thumbnail: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=300' },
      { id: 'e2', title: 'Episode 2: Blades in the Mist', duration: '24m', thumbnail: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=300' },
      { id: 'e3', title: 'Episode 3: The Crimson Moon', duration: '24m', thumbnail: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=300' }
    ],
    cast: [
      { name: 'Yuki Kaji', role: 'Ryoto (Voice)', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150' },
      { name: 'Kano Hanazawa', role: 'Sayuri (Voice)', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150' }
    ]
  },
  {
    id: 'm7',
    title: 'Neon Midnight Tokyo',
    poster: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=600',
    banner: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200',
    rating: 8.5,
    imdbRating: '8.2',
    year: 2025,
    duration: '2h 10m',
    country: 'Japan',
    badges: ['4K', 'SUB'],
    genre: ['Romance', 'Comedy'],
    category: 'Movie',
    description: 'An American travel writer lost in translation and a local neon light designer cross paths during an overnight train cancellation in Tokyo, kindling a glowing emotional connection.',
    trailer: 'https://assets.mixkit.co/videos/preview/mixkit-rain-hitting-the-streets-of-tokyo-at-night-42170-large.mp4',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-reflection-of-neon-lights-in-rainy-tokyo-puddles-42175-large.mp4',
    director: 'Naomi Kawase',
    language: 'English & Japanese',
    releaseDate: '2025-02-14',
    subtitles: ['English', 'Spanish', 'French'],
    cast: [
      { name: 'Timothée Chalamet Ross', role: 'Leo Winters', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150' },
      { name: 'Hikari Hikata', role: 'Miyu Sato', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150' }
    ]
  },
  {
    id: 'm8',
    title: 'The Canopy: Forests of Earth',
    poster: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?q=80&w=600',
    banner: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=1200',
    rating: 9.5,
    imdbRating: '9.4',
    year: 2024,
    duration: '1h 38m',
    country: 'New Zealand',
    badges: ['4K', 'SUB'],
    genre: ['Documentary'],
    category: 'Movie',
    description: 'An immersive cinematic documentary exploring the intricate biological communication systems networks operating beneath primordial rainforests in South America, Africa, and New Zealand.',
    trailer: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-dense-green-pine-forest-41584-large.mp4',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-sunlight-filtering-through-high-canopy-of-forest-trees-41583-large.mp4',
    director: 'David Attenborough Ross',
    language: 'English',
    releaseDate: '2024-04-22',
    subtitles: ['English', 'Spanish', 'Japanese', 'German'],
    cast: [
      { name: 'Dr. Suzanne Simard', role: 'Forest Ecologist', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150' }
    ]
  },
  {
    id: 'm9',
    title: 'Laugh Out Loud: Stand Up Special',
    poster: 'https://images.unsplash.com/photo-1516280440614-37939bbacd6a?q=80&w=600',
    banner: 'https://images.unsplash.com/photo-1514306191717-452ec28c7814?q=80&w=1200',
    rating: 7.9,
    imdbRating: '7.6',
    year: 2025,
    duration: '1h 12m',
    country: 'Australia',
    badges: ['HD', 'SUB'],
    genre: ['Comedy'],
    category: 'Movie',
    description: 'Australia’s award-winning comedian delivers a side-splitting stand-up performance directly addressing social anxiety, smartphone addictions, and modern relationships.',
    trailer: 'https://assets.mixkit.co/videos/preview/mixkit-stage-lights-glowing-in-a-theatre-43152-large.mp4',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-laughing-and-enjoying-standup-comedy-48999-large.mp4',
    director: 'Marcus G.',
    language: 'English',
    releaseDate: '2025-08-08',
    subtitles: ['English', 'Spanish'],
    cast: [
      { name: 'Sammy Miller', role: 'Comedian Self', avatar: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=150' }
    ]
  }
];

export const CATEGORIES = ['All', 'Movie', 'TV Series', 'Anime'];

export const GENRES = [
  'All',
  'Sci-Fi',
  'Action',
  'Horror',
  'Comedy',
  'Romance',
  'Thriller',
  'Adventure',
  'Documentary'
];
