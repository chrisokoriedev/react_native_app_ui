import type { ImageSourcePropType } from 'react-native';

const IMAGE_ASSETS: Record<string, ImageSourcePropType> = {
  '/images/abuja-villa.jpg': require('../../../assets/images/abuja-villa.jpg'),
  '/images/asokoro-land.jpg': require('../../../assets/images/asokoro-land.jpg'),
  '/images/avatar-agent.jpg': require('../../../assets/images/avatar-agent.jpg'),
  '/images/avatar-reviewer-2.jpg': require('../../../assets/images/avatar-reviewer-2.jpg'),
  '/images/avatar-reviewer.jpg': require('../../../assets/images/avatar-reviewer.jpg'),
  '/images/avatar-user.jpg': require('../../../assets/images/avatar-user.jpg'),
  '/images/banana-penthouse.jpg': require('../../../assets/images/banana-penthouse.jpg'),
  '/images/classical-house.jpg': require('../../../assets/images/classical-house.jpg'),
  '/images/eko-shortlet.jpg': require('../../../assets/images/eko-shortlet.jpg'),
  '/images/interior-bedroom.jpg': require('../../../assets/images/interior-bedroom.jpg'),
  '/images/interior-study.jpg': require('../../../assets/images/interior-study.jpg'),
  '/images/lekki-duplex.jpg': require('../../../assets/images/lekki-duplex.jpg'),
  '/images/max-house.jpg': require('../../../assets/images/max-house.jpg'),
  '/images/modern-office.jpg': require('../../../assets/images/modern-office.jpg'),
  '/images/park-avenue.jpg': require('../../../assets/images/park-avenue.jpg'),
  '/images/ph-residence.jpg': require('../../../assets/images/ph-residence.jpg'),
};

export function resolveImageAsset(path: string): ImageSourcePropType {
  if (path in IMAGE_ASSETS) {
    return IMAGE_ASSETS[path];
  }
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return { uri: path };
  }
  return IMAGE_ASSETS['/images/classical-house.jpg'];
}
