import cinemaCameraRigImg from '@/assets/cinema-camera-rig.jpg'
import featureFilmSetImg from '@/assets/feature-film-set.jpg'
import musicVideoSetImg from '@/assets/music-video-set.jpg'
import postColorSuiteImg from '@/assets/post-color-suite.jpg'
import webSeriesSetImg from '@/assets/web-series-set.jpg'
import type { ParallaxImageItem } from '@/components/ui/zoom-parallax'
import type { ServiceItem } from '@/components/sections/Services'

export const PROJECT_CATEGORIES = [
  'MUSIC VIDEOS',
  'SHORT FILMS',
  'WEB SERIES',
  'FEATURE FILMS',
] as const

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]

export interface ProjectItem {
  id: string
  code: string
  title: string
  category: ProjectCategory
  placeholderTag: string
  summary: string
  formatSpec: string
  image: string
  alt: string
  aspectClass: string
  gridClass: string
}

export const STUDIO_ABOUT_IMAGE = musicVideoSetImg

export const PARALLAX_IMAGES: ParallaxImageItem[] = [
  {
    src: musicVideoSetImg,
    alt: 'Steadicam operator framing a backlit performer inside a misty Mumbai film soundstage',
    label: '01 / SOUNDSTAGE DIRECTION',
  },
  {
    src: featureFilmSetImg,
    alt: 'Cinema technocrane unit filming a dramatic coastal sequence with warm HMI lighting at twilight',
    label: '02 / FEATURE CINEMATOGRAPHY',
  },
  {
    src: cinemaCameraRigImg,
    alt: 'Close-up of a digital cinema camera rig with matte box and anamorphic prime lens',
    label: '03 / OPTICS & CAMERA',
  },
  {
    src: webSeriesSetImg,
    alt: 'Nighttime rain-slicked Mumbai street film shoot with camera dolly crew under overhead canopy',
    label: '04 / EPISODIC NIGHT UNIT',
  },
  {
    src: postColorSuiteImg,
    alt: 'Darkened DI color-grading theatre with calibrated cinema monitor and tactile grading console',
    label: '05 / DI COLOUR SUITE',
  },
  {
    src: featureFilmSetImg,
    alt: 'Wide atmospheric film unit positioned along rocky coastal bluffs under golden lighting',
    label: '06 / LOCATION PRODUCTION',
  },
  {
    src: webSeriesSetImg,
    alt: 'Wet asphalt reflections and golden tungsten film lamps during a nocturnal Mumbai shoot',
    label: '07 / LIGHTING ARCHITECTURE',
  },
]

// Clearly labeled editable placeholders — replace with verified BEF releases
export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'concept-music-video-01',
    code: 'BEF-01',
    title: 'AMBER FREQUENCY',
    category: 'MUSIC VIDEOS',
    placeholderTag: 'PLACEHOLDER CONCEPT',
    summary:
      'High-contrast soundstage music video concept exploring kinetic Steadicam movement, backlit mist, and warm tungsten silhouettes. Replaceable with verified BEF music video release.',
    formatSpec: '4K ANAMORPHIC · 2.39:1',
    image: musicVideoSetImg,
    alt: 'Performer silhouetted in warm mist and rain on a dark soundstage with Steadicam crew',
    aspectClass: 'aspect-[16/10]',
    gridClass: 'md:col-span-7',
  },
  {
    id: 'concept-short-film-02',
    code: 'BEF-02',
    title: 'STUDY IN CHIAROSCURO',
    category: 'SHORT FILMS',
    placeholderTag: 'PLACEHOLDER CONCEPT',
    summary:
      'Intimate narrative short film concept crafted around disciplined shadow play, amber practical lighting, and theatrical DI colour finishing. Replaceable with verified BEF short film.',
    formatSpec: '35MM TEXTURE · 1.85:1',
    image: postColorSuiteImg,
    alt: 'Theatrical color grading suite showcasing an atmospheric golden chiaroscuro film frame',
    aspectClass: 'aspect-[4/5] md:aspect-[4/4.3]',
    gridClass: 'md:col-span-5',
  },
  {
    id: 'concept-web-series-03',
    code: 'BEF-03',
    title: 'MONSOON PRECINCT',
    category: 'WEB SERIES',
    placeholderTag: 'PLACEHOLDER CONCEPT',
    summary:
      'Episodic nocturnal thriller concept filmed on rain-soaked Mumbai streets with dolly precision, sodium-gold reflections, and immersive urban sound design. Replaceable placeholder entry.',
    formatSpec: '4K HDR EPISODIC · 2.00:1',
    image: webSeriesSetImg,
    alt: 'Mumbai film crew operating a track dolly under rain canopy during midnight street shoot',
    aspectClass: 'aspect-[4/5] md:aspect-[4/4.3]',
    gridClass: 'md:col-span-5',
  },
  {
    id: 'concept-feature-film-04',
    code: 'BEF-04',
    title: 'EDGE OF TIDE',
    category: 'FEATURE FILMS',
    placeholderTag: 'PLACEHOLDER CONCEPT',
    summary:
      'Large-scale feature film production concept combining technocrane choreography, coastal atmospheric fog, and natural twilight grading. Replaceable with verified BEF feature film.',
    formatSpec: 'ANAMORPHIC SCOPE · 2.39:1',
    image: featureFilmSetImg,
    alt: 'Feature film unit operating a sweeping technocrane on a misty coastline at dusk',
    aspectClass: 'aspect-[16/10]',
    gridClass: 'md:col-span-7',
  },
  {
    id: 'concept-music-video-05',
    code: 'BEF-05',
    title: 'PRIME OPTICS SESSION',
    category: 'MUSIC VIDEOS',
    placeholderTag: 'PLACEHOLDER CONCEPT',
    summary:
      'Precision-lit studio performance piece built on shallow depth of field, matte-box flares, and tactile dark-room minimalism. Replaceable placeholder concept.',
    formatSpec: 'LARGE FORMAT · 2.39:1',
    image: cinemaCameraRigImg,
    alt: 'Digital cinema camera rig and prime lens illuminated by warm key light in dark studio',
    aspectClass: 'aspect-[16/10]',
    gridClass: 'md:col-span-6',
  },
  {
    id: 'concept-short-film-06',
    code: 'BEF-06',
    title: 'AFTER THE RAIN',
    category: 'SHORT FILMS',
    placeholderTag: 'PLACEHOLDER CONCEPT',
    summary:
      'Character-driven coastal drama concept balancing human stillness against elemental scale. Replaceable with verified BEF festival or studio release.',
    formatSpec: '2K DI MASTER · 1.85:1',
    image: featureFilmSetImg,
    alt: 'Crew framing an atmospheric twilight sequence along rugged sea cliffs',
    aspectClass: 'aspect-[16/10]',
    gridClass: 'md:col-span-6',
  },
]

export const SERVICES_DATA: ServiceItem[] = [
  {
    number: '01',
    title: 'MUSIC VIDEO PRODUCTION',
    projectTypeValue: 'Music Video',
    description:
      'Creating visually striking music videos with strong storytelling, creative direction and cinematic execution.',
    scope: 'Creative Direction · Set Design · Choreography Camera · Colour Grade',
    image: musicVideoSetImg,
    alt: 'Music video production soundstage with volumetric backlighting and Steadicam operator',
  },
  {
    number: '02',
    title: 'SHORT FILM PRODUCTION',
    projectTypeValue: 'Short Film',
    description:
      'Bringing meaningful stories to life through thoughtful direction and compelling visuals.',
    scope: 'Script Development · Casting · Cinematography · Sound & DI Finishing',
    image: postColorSuiteImg,
    alt: 'Theatrical DI suite displaying a dramatic chiaroscuro short film sequence',
  },
  {
    number: '03',
    title: 'WEB SERIES',
    projectTypeValue: 'Web Series',
    description: 'Developing engaging episodic visual experiences.',
    scope: 'Showrunning Support · Multi-Day Unit Production · Episodic Post Pipeline',
    image: webSeriesSetImg,
    alt: 'Mumbai night shoot crew operating dolly track on wet city street for episodic series',
  },
  {
    number: '04',
    title: 'FEATURE FILMS',
    projectTypeValue: 'Feature Film',
    description:
      'Creating cinematic experiences through professional film production.',
    scope: 'Full Line Production · Large-Scale Lighting & Grip · Theatrical Mastering',
    image: featureFilmSetImg,
    alt: 'Feature film technocrane and lighting unit on coastal location at twilight',
  },
]
