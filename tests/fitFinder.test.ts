import { computeFit } from '@/lib/fitFinder';

describe('computeFit', () => {
  it('recommends medium size for balanced profile', () => {
    const result = computeFit({
      heightCm: 170,
      bustCm: 90,
      waistCm: 70,
      hipsCm: 95,
      compressionPref: 'medium'
    });
    expect(result.size).toBe('M');
  });
});
