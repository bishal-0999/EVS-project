import { ENVIRONMENT_PHOTOS as photos } from './environmentPhotos.js';

const photo = (name, alt, url) => ({ src: `/images/learn/${name}.jpg`, alt, creditUrl: url });
const images = {
  glacier: photo('glacier', 'Blue glacier ice beneath snow-covered mountains', 'https://unsplash.com/photos/ZHxyzb7hqDQ'),
  water: photo('waterfall', 'Fresh water flowing over mossy rocks in a green forest', 'https://unsplash.com/photos/wFQQP1L3Hks'),
  forest: photo('forest', 'Aerial view of a dense, living green forest canopy', 'https://unsplash.com/photos/tSif_KvDwZI'),
  solar: photo('solar', 'Rows of blue solar panels collecting sunlight', 'https://unsplash.com/photos/s_7BE4D2va0'),
  bee: photo('bee', 'A bee visiting a flower to collect pollen', 'https://unsplash.com/photos/P2d1sYy3Lsg'),
  ocean: photo('ocean', 'A turquoise ocean wave breaking into white foam', 'https://unsplash.com/photos/4CE7XYRyTk0'),
};
export const LEARN_VISUALS = {
  'Climate Change': { slogan: 'KEEP OUR\nPLANET COOL.', main: images.glacier, detail: photos['detail-climate'] },
  'Water Conservation': { slogan: 'EVERY DROP.\nEVERY LIFE.', main: images.water, detail: photos['detail-water'] },
  'Plastic Pollution': { slogan: 'LESS PLASTIC.\nMORE OCEAN.', main: images.ocean, detail: photos['detail-plastic'] },
  'Air Pollution': { slogan: 'CLEAN AIR.\nA SHARED RIGHT.', main: photos['learn-air'], detail: photos['detail-air'] },
  'Forests': { slogan: 'LET THE\nFORESTS LIVE.', main: images.forest, detail: photos['detail-forest'] },
  'Renewable Energy': { slogan: 'A BRIGHTER\nKIND OF POWER.', main: images.solar, detail: photos['detail-energy'] },
  'Biodiversity': { slogan: 'SMALL WINGS.\nBIG IMPACT.', main: images.bee, detail: photos['detail-wildlife'] },
  'Waste Management': { slogan: 'LESS WASTE.\nMORE LIFE.', main: photos['learn-waste'], detail: photos['detail-waste'] },
};
