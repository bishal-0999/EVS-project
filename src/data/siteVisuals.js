import { ENVIRONMENT_PHOTOS as photos } from './environmentPhotos.js';

// Each surface uses a separate collection so a topic keeps its meaning without
// repeating the same photograph throughout the experience.
const CONTENT_IMAGES = {
  'Climate Change': photos['content-climate'],
  'Water Conservation': photos['content-water'],
  'Plastic Pollution': photos['content-plastic'],
  'Air Pollution': photos['content-air'],
  Forests: photos['content-forest'],
  'Renewable Energy': photos['content-energy'],
  Biodiversity: photos['content-wildlife'],
  'Waste Management': photos['content-waste'],
  'Sustainable Transportation': photos['content-transport'],
};
const POSTER_IMAGES = {
  'Climate Change': photos['poster-climate'],
  'Water Conservation': photos['poster-water'],
  'Plastic Pollution': photos['poster-plastic'],
  'Air Pollution': photos['poster-air'],
  Forests: photos['poster-forest'],
  'Renewable Energy': photos['poster-energy'],
  Biodiversity: photos['poster-wildlife'],
  'Waste Management': photos['poster-waste'],
  'E-Waste': photos['poster-electronics'],
};
const INSPIRE_IMAGES = {
  'Climate Change': photos['inspire-climate'],
  'Water Conservation': photos['inspire-water'],
  'Plastic Pollution': photos['inspire-plastic'],
  'Air Pollution': photos['inspire-air'],
  Forests: photos['inspire-forest'],
  'Renewable Energy': photos['inspire-energy'],
  Biodiversity: photos['inspire-wildlife'],
  'Waste Management': photos['inspire-waste'],
  'E-Waste': photos['inspire-electronics'],
};
const ICON_TOPICS = {
  Waves: 'Plastic Pollution', Fish: 'Plastic Pollution', Droplets: 'Water Conservation',
  TreePine: 'Forests', Leaf: 'Forests', Globe: 'Biodiversity', Flame: 'Climate Change',
  Sun: 'Renewable Energy', Zap: 'Renewable Energy', Wind: 'Air Pollution',
  Cpu: 'E-Waste', Recycle: 'Waste Management',
};
const TOPIC_ALIASES = {
  deforestation: 'Forests', 'green campus': 'Forests', 'institutional sustainability': 'Forests',
  'biodiversity preservation': 'Biodiversity', 'climate action': 'Climate Change',
  'marine & waste': 'Plastic Pollution', 'resource preservation': 'Water Conservation',
  energy: 'Renewable Energy', 'consumption & waste': 'E-Waste',
};
function resolveTopic(topic, iconType) {
  const value = String(topic || '').trim().toLowerCase();
  return Object.keys({ ...CONTENT_IMAGES, ...POSTER_IMAGES }).find(key => key.toLowerCase() === value)
    || TOPIC_ALIASES[value] || ICON_TOPICS[iconType];
}
export function getTopicIcon(topic) {
  const resolved = resolveTopic(topic);
  return Object.keys(ICON_TOPICS).find(icon => ICON_TOPICS[icon] === resolved) || 'Leaf';
}
export function getContentPhoto(topic) {
  return CONTENT_IMAGES[resolveTopic(topic)] || photos['content-nature'];
}
export function getPosterPhoto(iconType, topic) {
  return POSTER_IMAGES[resolveTopic(topic, iconType)] || photos['poster-forest'];
}
export function getInspirePhoto(topic, iconType, usedSources = new Set()) {
  const key = resolveTopic(topic, iconType);
  const choices = [INSPIRE_IMAGES[key], POSTER_IMAGES[key], CONTENT_IMAGES[key], photos['inspire-forest']].filter(Boolean);
  return choices.find(photo => !usedSources.has(photo.src)) || choices[0];
}
export const ABOUT_PHOTO = photos['about-seedling'];
