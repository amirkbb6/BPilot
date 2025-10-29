import type { ImageSourcePropType } from 'react-native';

export type PlaceholderOptions = {
  background: string;
  accent: string;
  label: string;
  tagline?: string;
  detail?: string;
};

const createSvgSource = ({ background, accent, label, tagline, detail }: PlaceholderOptions): ImageSourcePropType => {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
  <svg width="960" height="720" viewBox="0 0 960 720" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${background}" />
        <stop offset="100%" stop-color="${accent}" />
      </linearGradient>
      <radialGradient id="rad" cx="80%" cy="20%" r="60%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.45" />
        <stop offset="100%" stop-color="${accent}" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect width="960" height="720" rx="56" fill="url(#grad)" />
    <circle cx="760" cy="140" r="220" fill="url(#rad)" />
    <text x="50%" y="48%" text-anchor="middle" font-family="'Helvetica Neue', 'Arial', sans-serif" font-size="96" fill="white" font-weight="600">${label}</text>
    ${tagline ? `<text x="50%" y="60%" text-anchor="middle" font-family="'Helvetica Neue', 'Arial', sans-serif" font-size="40" fill="white" fill-opacity="0.82">${tagline}</text>` : ''}
    ${detail ? `<text x="50%" y="69%" text-anchor="middle" font-family="'Helvetica Neue', 'Arial', sans-serif" font-size="30" fill="white" fill-opacity="0.65">${detail}</text>` : ''}
  </svg>`;
  return { uri: `data:image/svg+xml;utf8,${encodeURIComponent(svg)}` };
};

export const createPlaceholderSource = createSvgSource;

export const heroMedia = createSvgSource({
  background: '#0B1424',
  accent: '#8A7CFF',
  label: 'Puriva',
  tagline: 'Unleash Your Flow',
  detail: 'Athleisure pour yoga & pilates'
});

export const onboardingIllustration = createSvgSource({
  background: '#111827',
  accent: '#5CE1E6',
  label: 'Puriva',
  tagline: 'Studio',
  detail: 'Expérience mock haut de gamme'
});

export const lookbookMedia = {
  city: createSvgSource({
    background: '#8A7CFF',
    accent: '#12F7D6',
    label: 'City Dawn',
    tagline: 'Lookbook',
    detail: 'Capsules shoppables'
  })
};

export const productMedia = {
  aurora: [
    createSvgSource({ background: '#8A7CFF', accent: '#5CE1E6', label: 'Aurora', tagline: 'Flow Set' }),
    createSvgSource({ background: '#5CE1E6', accent: '#8A7CFF', label: 'Aurora', tagline: 'Lavande' }),
    createSvgSource({ background: '#12F7D6', accent: '#8A7CFF', label: 'Aurora', tagline: 'Onyx' })
  ],
  sculpt: [
    createSvgSource({ background: '#6C244C', accent: '#F8F6FF', label: 'Sculpt', tagline: 'Bra Airlift' }),
    createSvgSource({ background: '#F8F6FF', accent: '#6C244C', label: 'Sculpt', tagline: 'Merlot' })
  ],
  lunar: [
    createSvgSource({ background: '#4F6FFF', accent: '#5CE1E6', label: 'Lunar', tagline: 'Sculpt Tight' }),
    createSvgSource({ background: '#FF6F91', accent: '#4F6FFF', label: 'Lunar', tagline: 'Compression' })
  ]
};

