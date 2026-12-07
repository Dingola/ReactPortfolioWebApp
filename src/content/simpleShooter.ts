import type { PortfolioImage } from './types';

/** Shared gallery order and responsive image paths for both languages. */
const screenshots = [
  '01-hauptgraben-thompson',
  '02-laternengang-thompson',
  '03-nebelfeld-karabiner',
] as const;

type ScreenshotText = Pick<PortfolioImage, 'alt' | 'caption'>;

/** Pair the three in-game captures with their localized descriptions. */
export function simpleShooterImages(
  descriptions: readonly [ScreenshotText, ScreenshotText, ScreenshotText],
): PortfolioImage[] {
  return descriptions.map((description, index) => {
    const path = '/images/projects/simple-shooter/' + screenshots[index];
    return {
      ...description,
      src: path + '.png',
      width: 2560,
      height: 1440,
      sources: [
        {
          type: 'image/avif',
          srcSet: [640, 1280, 2560]
            .map((width) => path + '-' + width + '.avif ' + width + 'w')
            .join(', '),
        },
      ],
    };
  });
}
