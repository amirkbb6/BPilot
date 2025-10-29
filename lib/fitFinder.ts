import { z } from 'zod';
import type { SizeProfile } from '@/app/_mock/types';

export const fitFinderSchema = z.object({
  heightCm: z.number().min(140).max(200),
  bustCm: z.number().min(70).max(130),
  waistCm: z.number().min(55).max(120),
  hipsCm: z.number().min(70).max(140),
  compressionPref: z.enum(['light', 'medium', 'high'])
});

const compressionAdjustment: Record<SizeProfile['compressionPref'], number> = {
  light: 1,
  medium: 0,
  high: -1
};

const sizeOrder = ['XS', 'S', 'M', 'L', 'XL'] as const;

export type FitRecommendation = {
  size: (typeof sizeOrder)[number];
  copy: string;
};

export const computeFit = (input: SizeProfile): FitRecommendation => {
  const safe = fitFinderSchema.parse(input);
  const average = (safe.bustCm + safe.waistCm + safe.hipsCm) / 3;
  const baseIndex = Math.min(
    sizeOrder.length - 1,
    Math.max(0, Math.round((average - 80) / 10))
  );
  const adjustedIndex = Math.min(
    sizeOrder.length - 1,
    Math.max(0, baseIndex + compressionAdjustment[safe.compressionPref])
  );
  const size = sizeOrder[adjustedIndex];
  const copy =
    size === 'XS'
      ? "Privilégiez XS pour une tenue seconde peau et maintien précis."
      : size === 'XL'
        ? "XL assure un confort enveloppant tout en gardant la compression Puriva."
        : `La taille ${size} équilibrera maintien et mobilité.`;
  return { size, copy };
};
