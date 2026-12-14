
import type { ConferenceTrack, TrackId } from '../types/conference';

export const HERO_IMAGE_PATH =
  'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1600&q=85';

export const CONFERENCE_TRACKS: ConferenceTrack[] = [
  {
    id: 'civic',
    number: '01',
    name: 'Civic Innovation',
    shortName: 'Civic',
    tagline: 'Building Better Communities',
    description:
      'Exploring civic engagement, governance, public policy and community development.',
    leadHall: 'Hall A',
    sessionCount: 4,
    accentHex: '#2563eb',
    surfaceTintClass: 'bg-blue-50',
    textAccentClass: 'text-blue-700',
    borderAccentClass: 'border-blue-200',
    solidBgClass: 'bg-blue-700',
  },
  {
    id: 'climate',
    number: '02',
    name: 'Climate & Sustainability',
    shortName: 'Climate',
    tagline: 'Creating a Sustainable Future',
    description:
      'Research on climate change, environmental protection and sustainable development.',
    leadHall: 'Hall B',
    sessionCount: 4,
    accentHex: '#059669',
    surfaceTintClass: 'bg-emerald-50',
    textAccentClass: 'text-emerald-700',
    borderAccentClass: 'border-emerald-200',
    solidBgClass: 'bg-emerald-600',
  },
  {
    id: 'digital',
    number: '03',
    name: 'Digital Transformation',
    shortName: 'Digital',
    tagline: 'Technology for Tomorrow',
    description:
      'Exploring artificial intelligence, digital technologies and innovation.',
    leadHall: 'Hall C',
    sessionCount: 4,
    accentHex: '#e11d48',
    surfaceTintClass: 'bg-rose-50',
    textAccentClass: 'text-rose-700',
    borderAccentClass: 'border-rose-200',
    solidBgClass: 'bg-rose-600',
  },
  {
    id: 'culture',
    number: '04',
    name: 'Culture & Society',
    shortName: 'Culture',
    tagline: 'Understanding Society and Heritage',
    description:
      'Research on culture, education, social development and heritage.',
    leadHall: 'Hall D',
    sessionCount: 4,
    accentHex: '#d97706',
    surfaceTintClass: 'bg-amber-50',
    textAccentClass: 'text-amber-700',
    borderAccentClass: 'border-amber-200',
    solidBgClass: 'bg-amber-500',
  },
];

export function getTrackById(
  id: TrackId
): ConferenceTrack | undefined {
  return CONFERENCE_TRACKS.find((track) => track.id === id);
}

