import { normalizeSocialAudience } from '../../shared/socialAudiences.js';
import { AUDIENCES, getAudienceProfile, normalizeAudience } from '../../shared/audienceProfiles.js';
import { TOPIC_SAMPLES, LOCALIZED_SAMPLES } from '../data/audienceSamples.js';

const topics = ['Climate Change', 'Plastic Pollution', 'Water Conservation', 'Air Pollution', 'Deforestation', 'Waste Management', 'Renewable Energy', 'Biodiversity', 'Sustainable Transportation'];
const contextualActions = {
  'School Students': ['Ask your teacher to help your class save electricity.', 'Bring a reusable bottle to school when one is available.', 'Tell a teacher if you spot a leaking tap at school.', 'Discuss how your school could reduce traffic at the gate.', 'Use both sides of paper for class notes.', 'Learn your school’s bin labels with your teacher.', 'Draw how a solar panel uses sunlight to make power.', 'Observe plants in the school garden without disturbing them.', 'Discuss safe routes to school with your teacher and family.'],
  'College Students': ['Compare energy use in a shared campus space before and after a small change.', 'Work with the canteen to compare reusable and disposable packaging.', 'Record campus water leaks and report them to facilities staff.', 'Study traffic patterns near campus and propose ways to reduce idling.', 'Review paper purchasing and support protection of existing campus trees.', 'Check campus sorting rules before designing clear bin labels.', 'Compare a campus building’s energy needs with available renewable options.', 'Map campus habitats with a local expert and avoid disturbing wildlife.', 'Survey access to public transport and safe cycling routes around campus.'],
  'General Public': ['Switch off unused appliances where it is safe to do so.', 'Reuse bags and bottles you already own.', 'Arrange repairs for leaking taps when possible.', 'Avoid burning household rubbish.', 'Use paper carefully and protect trees in your neighbourhood.', 'Follow local collection rules when sorting household waste.', 'Check energy needs and local conditions before considering solar power.', 'Leave wild animals undisturbed and protect nearby plants.', 'Choose walking or public transport when routes are safe and accessible.'],
  'Farmers': ['Review fuel use and discuss locally suitable weather planning with an agricultural adviser.', 'Keep discarded farm plastic away from soil, animals, and waterways; use approved collection routes.', 'Check irrigation pipes for leaks and assess watering needs with local advice.', 'Seek locally suitable alternatives to burning crop residue.', 'Discuss suitable trees for field boundaries without clearing existing natural habitat.', 'Use approved collection routes for farm waste; do not reuse chemical containers.', 'Compare a pump’s energy needs, local sunlight, and total costs before considering solar equipment.', 'Identify useful field habitats with local advice before changing land management.', 'Coordinate deliveries when practical to reduce repeated transport trips.'],
  'Working Professionals': ['Review avoidable office electricity use with the facilities team.', 'Propose reusable meeting supplies and compare their full costs.', 'Report workplace water leaks to facilities staff.', 'Consider shared transport and reduce unnecessary vehicle idling where possible.', 'Review paper use and purchasing choices with your team.', 'Check workplace waste collection rules and improve bin signage.', 'Ask facilities staff to assess renewable options against actual energy needs and costs.', 'Support locally appropriate habitat care around the workplace with expert advice.', 'Compare accessible commuting options and discuss flexible travel arrangements.'],
};

export function buildLocalContent({ topic = 'Plastic Pollution', customTopic = '', targetAudience = 'College Students', language = 'English', contentType = 'Social Media Post', tone = 'Educational' } = {}) {
  const effectiveTopic = topic === 'Custom Topic' ? (customTopic.trim() || 'Environmental Conservation') : topic.trim();
  const audience = normalizeAudience(targetAudience);
  const profile = getAudienceProfile(audience);
  const index = topics.indexOf(effectiveTopic);
  const locale = LOCALIZED_SAMPLES[language];
  let title, explanation, context, fact, actionPoints, callToAction, detail = '', hashtags;

  if (language !== 'English' && !locale) throw new Error(`Local samples are not available in ${language}.`);
  if (locale) {
    const [intro, action, review, cta] = locale.profiles[AUDIENCES.indexOf(audience)];
    title = index >= 0 ? locale.topics[index] : `${locale.fallback}: ${effectiveTopic}`;
    explanation = index >= 0 ? locale.facts[index] : locale.fact;
    context = intro;
    fact = explanation;
    actionPoints = [action, review];
    callToAction = cta;
    hashtags = [locale.tag];
  } else {
    const sample = TOPIC_SAMPLES[effectiveTopic] || {
      title: `Care for nature: ${effectiveTopic}`,
      explanation: 'We all need clean air and water.',
      fact: 'Plants and animals need places to live.',
      action: 'Ask a grown-up to help you learn about this topic.',
      detail: 'This local sample offers general environmental guidance. Use live generation for a detailed explanation of your custom topic.',
    };
    title = sample.title;
    explanation = sample.explanation;
    fact = sample.fact;
    context = profile.context;
    detail = audience === 'Children' || tone === 'Simple' ? '' : sample.detail;
    const specificAction = audience === 'Children' ? sample.action : contextualActions[audience]?.[index];
    actionPoints = [specificAction, profile.action, profile.review].filter(Boolean);
    callToAction = profile.cta;
    hashtags = audience === 'Children' ? ['#HelpNature'] : ['#CareForNature', '#EcoGenAI'];
  }

  let mainContent;
  switch (contentType) {
    case 'Poster Text': mainContent = `${explanation}\n\n${callToAction}`; break;
    case 'Environmental Tips': mainContent = actionPoints.map((point, i) => `${i + 1}. ${point}`).join('\n'); break;
    case 'Educational Material': mainContent = [explanation, detail, context, actionPoints.at(-1)].filter(Boolean).join('\n\n'); break;
    case 'Awareness Article': mainContent = [explanation, detail, context, actionPoints[0], callToAction].filter(Boolean).join('\n\n'); break;
    default: mainContent = [explanation, context, actionPoints[0]].join('\n\n');
  }
  if (tone === 'Motivational' && !mainContent.includes(callToAction)) mainContent += `\n\n${callToAction}`;
  if (tone === 'Informative' && !mainContent.includes(fact) && contentType !== 'Poster Text') mainContent += `\n\n${fact}`;

  return {
    title,
    shortDescription: context,
    mainContent,
    keyFacts: [fact],
    actionPoints,
    callToAction,
    hashtags,
    metadata: { topic: effectiveTopic, targetAudience: audience, language, contentType, tone, source: 'EcoGen Local Sample', isSample: true },
  };
}

export const generateEcoContent = async (options) => buildLocalContent(options);

export const generateMockSocialPlatforms = async ({ topic = 'Plastic Pollution', audience = 'College Students', language = 'English', tone = 'Motivational' } = {}) => {
  audience = normalizeSocialAudience(audience);
  const sample = buildLocalContent({ topic, targetAudience: audience, language, tone, contentType: 'Social Media Post' });
  const englishTags = {
    'College Students': '#CampusAction', 'General Public': '#EverydayChange',
    'Farmers': '#FarmStewardship', 'Working Professionals': '#WorkplaceSustainability',
  };
  const localizedTags = {
    Hindi: ['#हरितपरिसर', '#हरितघर', '#खेती', '#हरितकार्यस्थल'],
    Kannada: ['#ಹಸಿರುಕಾಲೇಜು', '#ಹಸಿರುಮನೆ', '#ಕೃಷಿ', '#ಹಸಿರುಕೆಲಸದಸ್ಥಳ'],
    Telugu: ['#హరితకళాశాల', '#హరితఇల్లు', '#వ్యవసాయం', '#హరితకార్యాలయం'],
    Tamil: ['#பசுமைக்கல்லூரி', '#பசுமைவீடு', '#விவசாயம்', '#பசுமைப்பணியிடம்'],
    Assamese: ['#সেউজকলেজ', '#সেউজঘৰ', '#কৃষি', '#সেউজকৰ্মস্থান'],
  };
  const audienceIndex = ['College Students', 'General Public', 'Farmers', 'Working Professionals'].indexOf(audience);
  const audienceTag = language === 'English' ? englishTags[audience] : localizedTags[language][audienceIndex];
  const common = {
    shortMessage: sample.shortDescription,
    callToAction: sample.callToAction,
    hashtags: [...sample.hashtags, audienceTag],
  };
  // Lead with the group's own context, rather than a shared generic headline.
  const intro = `${sample.shortDescription}\n\n${sample.title}`;
  const shortCaption = `${sample.title}\n${sample.callToAction}`;
  // Keep the audience-specific action even if a long custom topic needs truncation.
  const titleBudget = Math.max(0, 259 - Array.from(sample.callToAction).length);
  const compactX = Array.from(shortCaption).length <= 260 ? shortCaption
    : `${Array.from(sample.title).slice(0, titleBudget).join('')}\n${sample.callToAction}`;
  return {
    instagram: { ...common, caption: `🌍 ${intro}\n\n${sample.actionPoints[0]}\n\n${sample.callToAction}` },
    linkedin: { ...common, caption: `${intro}\n\n${sample.keyFacts[0]}\n\n${sample.actionPoints.join('\n')}\n\n${sample.callToAction}` },
    x: { ...common, caption: compactX },
    whatsapp: { ...common, caption: `*${sample.title}*\n\n${sample.shortDescription}\n\n${sample.actionPoints.map(p => `• ${p}`).join('\n')}\n\n${sample.callToAction}` },
  };
};
