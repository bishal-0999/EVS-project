import { buildAudienceGuidance } from './audienceProfiles.js';

export const SOCIAL_AUDIENCES = ['College Students', 'General Public', 'Farmers', 'Working Professionals'];
export const normalizeSocialAudience = audience => SOCIAL_AUDIENCES.includes(audience) ? audience : 'College Students';

const socialFocus = {
  'College Students': 'Use campus life, affordable student habits, student clubs, shared accommodation, and peer participation. Invite classmates to try a campus challenge or student-led project. Hashtags and hooks should suit student communities.',
  'General Public': 'Use accessible everyday language, household choices, family routines, and neighbourhood examples. Offer affordable steps without assuming specialist knowledge. Invite neighbours or family to try one practical change.',
  'Farmers': 'Use relevant farm situations involving soil, irrigation, crops, livestock, costs, or local weather. Give respectful practical advice suited to local conditions. Invite farmer-to-farmer discussion and local agricultural advice; avoid campus or office examples and unsupported yield promises.',
  'Working Professionals': 'Use concise workplace language and examples involving office operations, purchasing, commuting, team decisions, and resource use. Suggest a feasible team action with ownership and a way to measure progress. Avoid student-oriented calls to action.',
};

export function buildSocialAudienceGuidance(audience) {
  const selected = normalizeSocialAudience(audience);
  return `${buildAudienceGuidance(selected)}\nSOCIAL PERSONALIZATION:\n${socialFocus[selected]}\nPersonalize each platform's opening hook, caption, shortMessage, callToAction, and hashtags to this group. Do not merely insert the audience name into identical copy. Keep the environmental topic central. Platform style changes presentation, not the audience: LinkedIn posts for farmers must still serve farmers, and Instagram posts for professionals must still serve professionals.`;
}
